import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8776","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8776/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","lab","add","more"]
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),("dark",{"width":1440,"height":900},True),("small320",{"width":320,"height":700},False)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light",reduced_motion="reduce")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(800)
    pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
    ov={}
    for s in SCREENS:
      pg.evaluate(f"screen='{s}';render()"); pg.wait_for_timeout(200)
      ov[s]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
    pg.evaluate("screen='today';render()"); pg.wait_for_timeout(600)
    pg.screenshot(path=f"audit/r16-{name}-today.png")
    checks={}
    if name=="desktop":
      checks["readiness"]=pg.evaluate("document.querySelector('.readiness')?.innerText.slice(0,160)")
      checks["risk_band"]=pg.evaluate("[...document.querySelectorAll('.kv')].map(e=>e.innerText).find(t=>t.includes('band'))")
      checks["orbit_tiles"]=pg.evaluate("document.querySelectorAll('[data-orbit]').length")
      # drag orbit
      box=pg.evaluate("(()=>{const r=document.querySelector('.orbit-stage').getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}})()")
      pg.mouse.move(box["x"],box["y"]); pg.mouse.down(); pg.mouse.move(box["x"]+180,box["y"],steps=12); pg.mouse.up()
      pg.wait_for_timeout(400)
      checks["orbit_transform"]=pg.evaluate("document.querySelector('.orbit-ring').style.transform")
      pg.screenshot(path="audit/r16-desktop-orbit-drag.png")
      # deep link
      pg.goto(BASE+"#/lab/rocky",wait_until="domcontentloaded"); pg.wait_for_timeout(800)
      checks["deeplink"]=pg.evaluate("screen+'/'+selected+' hash='+location.hash")
      pg.screenshot(path="audit/r16-desktop-deeplink-lab.png")
      pg.evaluate("screen='today';selected='rocky';render()"); pg.wait_for_timeout(500)
      checks["share_btn"]=pg.evaluate("document.querySelector('[data-share]')?.innerText")
    out[name]={"overflow_max":max(ov.values()),"overflow":ov,"errors":errors,"checks":checks}
    ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
