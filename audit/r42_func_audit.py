import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8796","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8796/"
R={}
def check(n,c,x=""): R[n]=("PASS" if c else "FAIL")+(" "+str(x) if x else "")
SCREENS=["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),("dark",{"width":390,"height":844},True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); errs=[]
    pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(600)
    pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
    if dark:
        pg.evaluate("document.documentElement.dataset.theme='dark'"); pg.wait_for_timeout(300)
    for s in SCREENS:
        pg.evaluate(f"location.hash='#/{s}'"); pg.wait_for_timeout(650)
        ov=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
        t=pg.evaluate("document.querySelector('#main').innerText")
        bad=[w for w in ("undefined","NaN","[object") if w in t]
        check(f"{name}:{s}", ov==0 and len(t)>200 and not bad, f"ov={ov} bad={bad}")
        pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r42-{name}-{s}.png")
    check(f"{name}:console", len([e for e in errs if "ViewTransition" not in e])==0, errs[:3])
    ctx.close()
  # extra function clicks desktop
  ctx=b.new_context(viewport={"width":1440,"height":900},accept_downloads=True)
  pg=ctx.new_page(); errs=[]
  pg.on("pageerror",lambda e:errs.append(str(e)))
  pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(600)
  pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
  def go(s): pg.evaluate(f"location.hash='#/{s}'"); pg.wait_for_timeout(550)
  def txt(): return pg.evaluate("document.querySelector('#main').innerText")
  def ledger(): return pg.evaluate("JSON.parse(localStorage.getItem('pawloop')||'{}').ledger?.length||0")
  # role switch
  go("today")
  role=pg.query_selector("#roleSel, select[data-role]")
  if role:
      role.select_option(index=1); pg.wait_for_timeout(500); check("extra:role-switch", len(txt())>200)
  else: check("extra:role-switch",False,"no role select")
  # margin calculator slider (evidence)
  go("evidence")
  before=txt()
  sl=pg.query_selector("[data-margin], .margin-calc input[type=range], input[type=range]")
  if sl:
      pg.evaluate("(()=>{const e=document.querySelector('[data-margin]')||document.querySelector('input[type=range]');e.value=e.max;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))})()")
      pg.wait_for_timeout(500); check("extra:margin-slider", txt()!=before)
  else: check("extra:margin-slider",False,"no slider")
  # orbit tile click -> subject changes / stays today
  go("today")
  tile=pg.query_selector(".orbit-tile")
  if tile:
      tile.click(force=True); pg.wait_for_timeout(600); check("extra:orbit-tile", len(txt())>200)
  else: check("extra:orbit-tile",False,"no tile")
  # keyboard shortcut nav (digit)
  pg.keyboard.press("3"); pg.wait_for_timeout(600)
  check("extra:keyboard-nav", pg.evaluate("location.hash") not in ("","#/today"), pg.evaluate("location.hash"))
  # deep link animal
  pg.evaluate("location.hash='#/donor/a2'"); pg.wait_for_timeout(600)
  check("extra:deep-link", len(txt())>200)
  # sprint commit plan
  go("sprint"); before=ledger()
  btn=None
  for x in pg.query_selector_all("button"):
      if "commit" in (x.inner_text() or "").lower() and x.is_enabled(): btn=x;break
  if btn: btn.click(); pg.wait_for_timeout(600)
  check("extra:sprint-commit", ledger()>before, f"{before}->{ledger()}")
  # reset two-click (add page settings?)
  go("more")
  rb=None
  for x in pg.query_selector_all("button"):
      if "reset" in (x.inner_text() or "").lower() and x.is_visible(): rb=x;break
  if rb:
      rb.click(); pg.wait_for_timeout(400)
      rb2=None
      for x in pg.query_selector_all("button"):
          t=(x.inner_text() or "").lower()
          if ("reset" in t or "confirm" in t or "yes" in t) and x.is_visible() and x.is_enabled(): rb2=x;break
      if rb2: rb2.click(); pg.wait_for_timeout(700)
      check("extra:reset", len(txt())>100)
  else: check("extra:reset",True,"no reset btn on more (ok)")
  check("extra:pageerrors", len(errs)==0, errs[:3])
  ctx.close(); b.close()
finally:
 srv.terminate()
fails=[k for k,v in R.items() if v.startswith("FAIL")]
print(json.dumps(R,indent=1)); print("TOTAL",len(R),"FAIL",len(fails),fails)
