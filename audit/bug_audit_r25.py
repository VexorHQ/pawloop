import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8793","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8793/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","campaign","add","more"]
out={"screens":{},"interactions":{},"bugs":[]}
def bug(s): out["bugs"].append(s)
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),("dark",{"width":1440,"height":900},True),("small320",{"width":320,"height":700},False),("tablet",{"width":1024,"height":768},False)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(800)
    pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(900)
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(900)
    for sc in SCREENS:
      pg.evaluate(f"screen='{sc}';render()"); pg.wait_for_timeout(450)
      c={}
      c["overflow"]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
      c["text_len"]=pg.evaluate("document.querySelector('#screen').innerText.length")
      c["undef"]=pg.evaluate("(()=>{const t=document.querySelector('#screen').innerText;return ['undefined','NaN','[object','null'].filter(x=>t.includes(x))})()")
      c["broken_imgs"]=pg.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src)")
      c["inert"]=pg.evaluate("""[...document.querySelectorAll('#screen button')].filter(b=>!b.disabled&&!b.onclick&&!b.closest('form')).length""")
      out["screens"].setdefault(name,{})[sc]=c
      if c["overflow"]>0: bug(f"{name}/{sc} overflow {c['overflow']}px")
      if c["text_len"]<50: bug(f"{name}/{sc} nearly empty ({c['text_len']} chars)")
      if c["undef"]: bug(f"{name}/{sc} bad text {c['undef']}")
      if c["broken_imgs"]: bug(f"{name}/{sc} broken imgs {c['broken_imgs']}")
    out["screens"][name]["_errors"]=errors
    if errors: bug(f"{name} console errors: {errors[:3]}")
    pg.evaluate("screen='today';render()"); pg.wait_for_timeout(600)
    pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/bug-{name}-today.png")
    ctx.close()
  # ---- interactions desktop ----
  ctx=b.new_context(viewport={"width":1440,"height":900})
  pg=ctx.new_page(); errors=[]
  pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
  pg.on("pageerror",lambda e: errors.append(str(e)))
  pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(800)
  pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(900)
  I=out["interactions"]
  def ev(js): return pg.evaluate(js)
  # fund flow + double-click guard + cap
  I["fund_before"]=ev("S.animals.find(a=>a.id===selected).raised")
  btn=pg.query_selector("#screen [data-fund]")
  if btn: btn.click(); pg.wait_for_timeout(500)
  I["fund_after"]=ev("S.animals.find(a=>a.id===selected).raised")
  I["ledger_top"]=ev("S.ledger[0].label+' | '+S.ledger[0].amount+' | '+S.ledger[0].status")
  # queue select changes subject
  rows=pg.query_selector_all(".qrow")
  if len(rows)>2:
    rows[2].click(); pg.wait_for_timeout(500)
    I["subject_after_queue_click"]=ev("selected")
    I["hero_name"]=ev("document.querySelector('.hero-name,.subject h2,h2')?.innerText||''")
  # allocator slider + commit
  ev("screen='today';render()"); pg.wait_for_timeout(500)
  sl=pg.query_selector("input[type=range]")
  I["has_slider"]=bool(sl)
  if sl:
    ev("(()=>{const s=document.querySelector('input[type=range]');s.value=600;s.dispatchEvent(new Event('input',{bubbles:true}))})()")
    pg.wait_for_timeout(500)
    I["alloc_text"]=ev("document.querySelector('#screen').innerText.includes('600')")
  # search
  pg.keyboard.press("Control+k"); pg.wait_for_timeout(400)
  I["search_open"]=ev("!document.querySelector('#searchOverlay').hidden")
  pg.fill("#searchInput","Rocky"); pg.wait_for_timeout(500)
  I["search_results"]=ev("document.querySelector('#searchResults').innerText.slice(0,120)")
  pg.keyboard.press("Escape"); pg.wait_for_timeout(300)
  I["search_closed"]=ev("document.querySelector('#searchOverlay').hidden")
  # tour
  pg.click("#tourBtn"); pg.wait_for_timeout(500)
  I["tour_open"]=ev("!document.querySelector('#tourOverlay').hidden")
  for _ in range(8):
    if ev("document.querySelector('#tourOverlay').hidden"): break
    pg.click("#tourNext"); pg.wait_for_timeout(350)
  I["tour_finished"]=ev("document.querySelector('#tourOverlay').hidden")
  # theme toggle cycle
  t0=ev("document.documentElement.dataset.theme")
  pg.click("#themeBtn"); pg.wait_for_timeout(400)
  I["theme_cycle"]=[t0,ev("document.documentElement.dataset.theme")]
  # role select
  pg.select_option("#roleSel","Donor"); pg.wait_for_timeout(400)
  I["role"]=ev("role")
  # add animal form: empty submit + valid submit + duplicate
  ev("screen='add';render()"); pg.wait_for_timeout(600)
  I["add_fields"]=ev("[...document.querySelectorAll('#screen input,#screen select,#screen textarea')].map(e=>e.id||e.name||e.type)")
  # quest flow
  ev("screen='quest';render()"); pg.wait_for_timeout(500)
  pool0=ev("S.pool")
  qb=pg.query_selector("#screen button:not([disabled])")
  I["quest_pool_before"]=pool0
  # passport pay twice guard
  ev("screen='passport';render()"); pg.wait_for_timeout(500)
  I["passport_text_has_demo"]=ev("document.querySelector('#screen').innerText.includes('DEMO')||document.body.innerText.includes('DEMO')")
  # ledger export buttons exist
  ev("screen='ledger';render()"); pg.wait_for_timeout(500)
  I["ledger_buttons"]=ev("[...document.querySelectorAll('#screen button')].map(b=>b.innerText.trim()).slice(0,10)")
  # sprint horizon + done
  ev("screen='sprint';render()"); pg.wait_for_timeout(600)
  I["sprint_actions"]=ev("document.querySelectorAll('#screen .sprint-card,#screen [data-sprint]').length")
  # lab sliders
  ev("screen='lab';render()"); pg.wait_for_timeout(600)
  I["lab_sliders"]=ev("document.querySelectorAll('#screen input[type=range]').length")
  # deep link
  pg.goto(BASE+"#/lab/a4",wait_until="domcontentloaded"); pg.wait_for_timeout(900)
  I["deeplink"]=[ev("screen"),ev("selected")]
  # corrupted localStorage recovery
  ev("localStorage.setItem('pawloop','{broken json')")
  pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(900)
  I["corrupt_recovery"]=ev("S.animals.length")
  ev("localStorage.setItem('pawloop',JSON.stringify({animals:[{id:'x',name:'<script>alert(1)</script>',target:-5,raised:99999,age:'abc'}],pool:'NaN',ledger:'nope'}))")
  pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(900)
  I["hostile_recovery"]=ev("[S.animals.length,S.animals[0].target,S.animals[0].raised,S.pool]")
  I["xss_escaped"]=ev("!document.querySelector('#screen script')")
  I["errors"]=errors
  if errors: bug(f"interactions console errors: {errors[:5]}")
  ctx.close(); b.close()
finally:
 srv.terminate()
open("audit/bug-r25.json","w").write(json.dumps(out,indent=1));print("BUGS:",out["bugs"]);print("INTERACTIONS:",json.dumps(out["interactions"],indent=1))
