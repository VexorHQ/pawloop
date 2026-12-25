import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8782","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8782/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),("dark",{"width":1440,"height":900},True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(1000)
    pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(1000)
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(1000)
    ov={}
    for s in SCREENS:
      pg.evaluate(f"screen='{s}';render()"); pg.wait_for_timeout(220)
      ov[s]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
    pg.evaluate("screen='today';render()"); pg.wait_for_timeout(600)
    tier_before=pg.evaluate("document.documentElement.dataset.quality")
    pg.wait_for_timeout(7000)  # adaptive monitor windows
    tier_after=pg.evaluate("document.documentElement.dataset.quality")
    checks=pg.evaluate("""()=>({canvas:!!document.getElementById('paw3d'),
      points:window.__paw3d?window.__paw3d.points():0,
      orbit:!!document.querySelector('.orbit-ring'),
      motes:document.querySelectorAll('#pawMotes i').length,
      anims:document.getAnimations().filter(a=>a.playState==='running').length,
      lazy:[...document.querySelectorAll('img')].filter(i=>i.loading==='lazy').length,
      imgs:document.querySelectorAll('img').length})""")
    pg.screenshot(path=f"audit/perf-{name}-today.png")
    out[name]={"overflow":ov,"tier_before":tier_before,"tier_after_7s":tier_after,**checks,"errors":errors}
    ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
