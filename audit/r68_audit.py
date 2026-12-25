import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
ROOT="/home/hatch/workspace/pawloop-r61"
srv=subprocess.Popen([sys.executable,"-m","http.server","8797","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8797/"
screens=["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
bad=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),("dark",{"width":390,"height":844},True),("small320",{"width":320,"height":700},False)]:
   ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
   pg=ctx.new_page(); errs=[]
   pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
   pg.on("pageerror",lambda e: errs.append(str(e)))
   pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(700)
   pg.evaluate("localStorage.clear()")
   if dark: pg.evaluate("localStorage.setItem('pawloop-theme','dark');document.documentElement.dataset.theme='dark'")
   pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
   for s in screens:
    pg.evaluate(f"location.hash='#/{s}'"); pg.wait_for_timeout(380)
    if dark: pg.evaluate("document.documentElement.dataset.theme='dark'")
    r=pg.evaluate("""()=>({ov:document.documentElement.scrollWidth-innerWidth,
      txt:document.querySelector('#main')?.innerText.length||0,
      bad:/undefined|NaN|\\[object/.test(document.querySelector('#main')?.innerText||''),
      demo:[...document.querySelectorAll('body *')].filter(e=>e.children.length===0&&/\\bdemo\\b/i.test(e.textContent)&&!e.closest('.stamp-demo')).length})""")
    if r["ov"]>0 or r["txt"]<200 or r["bad"]: bad.append((name,s,r))
    if s in ("today","donor","care","more","add","evidence"):
        pg.screenshot(path=f"{ROOT}/audit/r68-{name}-{s}.png")
   if errs: bad.append((name,"console",errs[:3]))
   ctx.close()
  b.close()
finally: srv.terminate()
print("BAD:",bad)
print("R68 PASS" if not bad else "R68 FAIL")
