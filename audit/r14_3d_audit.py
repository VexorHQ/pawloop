import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8781","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1.2); BASE="http://127.0.0.1:8781/"
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark,rm in [("desktop",{"width":1440,"height":900},False,False),
                          ("mobile",{"width":390,"height":844},False,False),
                          ("dark",{"width":1440,"height":900},True,False),
                          ("reduced",{"width":390,"height":844},False,True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light",
                      reduced_motion="reduce" if rm else "no-preference")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="networkidle")
    pg.evaluate("localStorage.removeItem('pawloop')"); pg.reload(wait_until="networkidle")
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="networkidle")
    pg.wait_for_timeout(900)
    if name=="desktop":
      pg.mouse.move(1000,300); pg.wait_for_timeout(600)
    info=pg.evaluate("""()=>{const c=document.getElementById('paw3d');
      let painted=0; if(c){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
        for(let i=3;i<d.length;i+=4000) if(d[i]>0) painted++;}
      return {canvas:!!c,points:window.__paw3d?__paw3d.points():0,painted,
        overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth};}""")
    # motion proof: canvas pixels change between two frames
    def snap():
      return pg.evaluate("""()=>{const c=document.getElementById('paw3d');
        const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let s=0;
        for(let i=0;i<d.length;i+=997) s+=d[i]; return s;}""")
    a=snap(); pg.wait_for_timeout(700); info["moving"]=snap()!=a
    pg.screenshot(path=f"audit/r14-{name}-today.png")
    info["errors"]=errors
    out[name]=info
    ctx.close()
  b.close()
finally:
  srv.terminate()
print(json.dumps(out,indent=1))
