import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8775","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8775/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","lab","add","more"]
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),("dark",{"width":1440,"height":900},True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light",reduced_motion="reduce")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(900)
    pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(900)
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(900)
    ov={}
    for s in SCREENS:
      pg.evaluate(f"screen='{s}';render()"); pg.wait_for_timeout(220)
      ov[s]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
    pg.evaluate("screen='today';render()"); pg.wait_for_timeout(500)
    pg.screenshot(path=f"audit/r15-{name}-today.png")
    checks={}
    if name=="desktop":
      pg.click("#tourBtn"); pg.wait_for_timeout(400)
      checks["tour1"]=pg.evaluate("document.querySelector('#tourTitle').innerText+' | '+screen")
      for i in range(4):
        pg.click("#tourNext"); pg.wait_for_timeout(350)
      checks["tour5"]=pg.evaluate("document.querySelector('#tourTitle').innerText+' | '+screen+' | '+document.querySelector('#tourNext').innerText")
      pg.screenshot(path="audit/r15-desktop-tour.png")
      pg.click("#tourNext"); pg.wait_for_timeout(250)
      checks["tour_closed"]=pg.evaluate("document.querySelector('#tourOverlay').hidden")
      checks["skip_link"]=pg.evaluate("document.querySelector('.skip-link').innerText")
      checks["hero_fetchpriority"]=pg.evaluate("document.querySelector('.hero-img')?.getAttribute('fetchpriority')")
      pg.evaluate("screen='lab';render()"); pg.wait_for_timeout(500)
      pg.screenshot(path="audit/r15-desktop-lab.png")
    out[name]={"overflow_max":max(ov.values()),"overflow":ov,"errors":errors,"checks":checks}
    ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
