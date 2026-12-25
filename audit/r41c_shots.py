import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8803","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("mobile",{"width":390,"height":844},False),("desktop",{"width":1440,"height":900},False),("dark",{"width":390,"height":844},True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page();errs=[]
    pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto("http://127.0.0.1:8803/",wait_until="domcontentloaded");pg.wait_for_timeout(400)
    pg.evaluate("localStorage.clear()"+(";localStorage.setItem('pawloop-theme','dark')" if dark else ""))
    pg.reload(wait_until="domcontentloaded");pg.wait_for_timeout(700)
    for s in ["foster","donor","ledger","today","lab","care","sprint"]:
        pg.evaluate(f"location.hash='#/{s}'");pg.wait_for_timeout(650)
        if s=="today":
            pg.evaluate("document.querySelector('.orbit-panel')?.scrollIntoView()");pg.wait_for_timeout(900)
        else:
            pg.evaluate("window.scrollTo(0,0)");pg.wait_for_timeout(150)
        ov=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
        print(name,s,"overflow",ov)
        pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r41c-{name}-{s}.png")
    print(name,"errors",errs)
    ctx.close()
  b.close()
finally:srv.terminate()
