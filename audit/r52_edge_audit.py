import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8798","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8798/"
R={}
def check(n,c,x=""): R[n]=("PASS" if c else "FAIL")+(" "+str(x)[:220] if x else "")
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  def fresh(vp={"width":390,"height":844},**kw):
    ctx=b.new_context(viewport=vp,**kw); pg=ctx.new_page(); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(500)
    pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(700)
    return ctx,pg,errs
  def txt(pg): return pg.evaluate("document.querySelector('#main').innerText")
  def go(pg,s,w=500): pg.evaluate(f"location.hash='#/{s}'"); pg.wait_for_timeout(w)

  # 1 hostile localStorage variants
  for label,payload in [("garbage","{{{not json"),("array","[1,2,3]"),("nulls",'{"animals":null,"ledger":"x"}'),
                        ("xss-name",None),("huge-numbers",None),("missing-fields",'{"animals":[{"id":"z1"}],"ledger":[]}')]:
    ctx,pg,errs=fresh()
    if label in("xss-name","huge-numbers"):
        go(pg,"campaign"); b0=pg.query_selector("#main button:has-text('Fund RM')")
        if b0: b0.click(); pg.wait_for_timeout(400)
    if label=="xss-name":
        pg.evaluate("""()=>{const s=JSON.parse(localStorage.getItem('pawloop'));s.animals[0].name='<img src=x onerror=window.__xss=1>';s.animals[0].story='<script>window.__xss=2</'+'script>';localStorage.setItem('pawloop',JSON.stringify(s))}""")
    elif label=="huge-numbers":
        pg.evaluate("""()=>{const s=JSON.parse(localStorage.getItem('pawloop'));s.animals.forEach(a=>{a.raised=1e12;a.target=-5;a.wait=-99;a.age=9999;a.photos=-3});localStorage.setItem('pawloop',JSON.stringify(s))}""")
    else:
        pg.evaluate(f"localStorage.setItem('pawloop',{json.dumps(payload)})")
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
    t=txt(pg); xss=pg.evaluate("window.__xss||0")
    check("hostile:"+label, len(t)>150 and not errs and xss==0 and "NaN" not in t and "undefined" not in t, f"errs={errs[:2]} xss={xss} len={len(t)}")
    ctx.close()

  # 2 invalid hash / deep links / back-forward
  ctx,pg,errs=fresh()
  for h in ["#/nope","#/today/ghost-animal","#/evidence/rocky","#garbage","#/today/rocky/extra","#/"]:
    pg.evaluate(f"location.hash={json.dumps(h)}"); pg.wait_for_timeout(450)
    check("hash:"+h, len(txt(pg))>150 and not errs, errs[:2])
  go(pg,"donor"); go(pg,"ledger"); pg.go_back(); pg.wait_for_timeout(600)
  check("back-nav", "Donor" in txt(pg) or "donor" in pg.evaluate("location.hash"), pg.evaluate("location.hash"))
  pg.go_forward(); pg.wait_for_timeout(600)
  check("forward-nav", len(txt(pg))>150 and not errs, pg.evaluate("location.hash"))
  # rapid nav all screens
  for s in ["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]*2:
    pg.evaluate(f"location.hash='#/{s}'"); pg.wait_for_timeout(60)
  pg.wait_for_timeout(900)
  check("rapid-nav", len(txt(pg))>150 and not errs and pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")==0, errs[:2])
  ctx.close()

  # 3 fund cap: fund same animal repeatedly past target
  ctx,pg,errs=fresh({"width":1440,"height":900})
  go(pg,"campaign")
  for i in range(12):
    btn=pg.query_selector("#main button[data-fund], #main button:has-text('Fund RM')")
    if not btn: break
    try: btn.click(timeout=2000)
    except Exception: break
    pg.wait_for_timeout(250)
  over=pg.evaluate("""()=>{const s=JSON.parse(localStorage.getItem('pawloop'));return s.animals.filter(a=>a.raised>a.target).map(a=>a.name+' '+a.raised+'/'+a.target)}""")
  check("fund-cap", not over and not errs, over)
  # double outcome click
  go(pg,"triage")
  ob=pg.query_selector("button[data-outcome], #outcomeAdopted, button:has-text('Adopted / placed')")
  if ob:
    ob.click(); pg.wait_for_timeout(400)
    ob2=pg.query_selector("button[data-outcome], #outcomeAdopted, button:has-text('Adopted / placed')")
    if ob2:
        try: ob2.click(timeout=1500)
        except Exception: pass
        pg.wait_for_timeout(400)
    n=pg.evaluate("""()=>{const s=JSON.parse(localStorage.getItem('pawloop'));return (s.outcomes||[]).length}""")
    check("outcome-anti-double", n<=1 and not errs, f"outcomes={n}")
  else: check("outcome-anti-double",False,"no outcome btn")
  ctx.close()

  # 4 add animal: empty, duplicate, long name, extreme values
  ctx,pg,errs=fresh({"width":1440,"height":900})
  go(pg,"campaign"); b0=pg.query_selector("#main button:has-text('Fund RM')")
  if b0: b0.click(); pg.wait_for_timeout(400)
  go(pg,"add")
  before=pg.evaluate("JSON.parse(localStorage.getItem('pawloop')).animals.length")
  sub=pg.query_selector("#addForm button[type=submit], form button[type=submit], #addBtn")
  if sub:
    sub.click(); pg.wait_for_timeout(500)
    after=pg.evaluate("JSON.parse(localStorage.getItem('pawloop')).animals.length")
    check("add-empty-blocked", after==before and not errs, f"{before}->{after}")
  else: check("add-empty-blocked",False,"no submit")
  name=pg.query_selector("#fName")
  if name and sub:
    name.fill("Rocky"); sub.click(); pg.wait_for_timeout(600)
    after=pg.evaluate("JSON.parse(localStorage.getItem('pawloop')).animals.length")
    names=pg.evaluate("JSON.parse(localStorage.getItem('pawloop')).animals.map(a=>a.name)")
    check("add-duplicate", names.count("Rocky")<=1 and not errs, names)
  ctx.close()

  # 5 search: empty, no result, xss query, esc
  ctx,pg,errs=fresh()
  pg.keyboard.press("Control+k"); pg.wait_for_timeout(500)
  inp=pg.query_selector("#searchOverlay input, input[type=search]")
  if inp:
    inp.fill("<script>alert(1)</script>"); pg.wait_for_timeout(500)
    check("search-xss-query", not errs and pg.evaluate("window.__xss||0")==0, errs[:2])
    inp.fill("zzzznope"); pg.wait_for_timeout(500)
    check("search-no-result", len(txt(pg))>50 and not errs)
    pg.keyboard.press("Escape"); pg.wait_for_timeout(400)
    check("search-esc-closes", pg.evaluate("document.querySelector('#searchOverlay')?.hidden!==false"))
  else: check("search-xss-query",False,"no search input")
  ctx.close()

  # 6 theme persist + reduced motion + resize
  ctx,pg,errs=fresh()
  tb=pg.query_selector("#themeBtn, button[aria-label*='theme' i], button[aria-label*='Theme']")
  if tb:
    tb.click(); pg.wait_for_timeout(400)
    th=pg.evaluate("document.documentElement.dataset.theme")
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(700)
    check("theme-persist", pg.evaluate("document.documentElement.dataset.theme")==th and not errs, th)
  else: check("theme-persist",False,"no theme btn")
  pg.set_viewport_size({"width":320,"height":640}); pg.wait_for_timeout(500)
  check("resize-320", pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")==0)
  pg.set_viewport_size({"width":1440,"height":900}); pg.wait_for_timeout(500)
  check("resize-desktop", pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")==0 and not errs)
  ctx.close()
  ctx,pg,errs=fresh(reduced_motion="reduce")
  anims=pg.evaluate("document.getAnimations().filter(a=>a.playState==='running').length")
  check("reduced-motion", anims<=2 and len(txt(pg))>150, f"running={anims}")
  ctx.close()

  # 7 keyboard: digits while typing should not navigate; tour esc
  ctx,pg,errs=fresh({"width":1440,"height":900})
  go(pg,"add")
  inp=pg.query_selector("#fName")
  if inp:
    inp.click(); pg.keyboard.type("123"); pg.wait_for_timeout(400)
    check("digits-while-typing", "add" in pg.evaluate("location.hash"), pg.evaluate("location.hash"))
  ctx.close()

  # 8 animation jank sample: nav tour long frames
  ctx,pg,errs=fresh()
  pg.evaluate("""()=>{window.__frames=[];let last=performance.now();
    const loop=t=>{window.__frames.push(t-last);last=t;if(window.__frames.length<400)requestAnimationFrame(loop)};
    requestAnimationFrame(loop)}""")
  for s in ["today","donor","evidence","sprint","more","today"]:
    go(pg,s,700)
  fr=pg.evaluate("window.__frames.slice(5)")
  if fr:
    frs=sorted(fr); p95=frs[int(len(frs)*0.95)]; long=sum(1 for f in fr if f>50)
    check("anim-frames", p95<100, f"n={len(fr)} p95={p95:.0f}ms long>50ms={long}")
  ctx.close()
  print(json.dumps(R,indent=1))
  fails=[k for k,v in R.items() if v.startswith("FAIL")]
  print("TOTAL",len(R),"FAIL",len(fails),fails)
finally:
 srv.terminate()
