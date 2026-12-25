import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8793","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8793/"
MEASURE="""(ms)=>new Promise(res=>{let frames=0,last=performance.now(),dts=[],t0=last;
 function tick(t){frames++;dts.push(t-last);last=t;
  if(t-t0<ms)requestAnimationFrame(tick);
  else{dts.sort((a,b)=>a-b);res({fps:+(frames/((t-t0)/1000)).toFixed(1),
   p50:+dts[Math.floor(dts.length*.5)].toFixed(1),p95:+dts[Math.floor(dts.length*.95)].toFixed(1),
   worst:+dts[dts.length-1].toFixed(1),frames});}}
 requestAnimationFrame(tick);})"""
tag=sys.argv[1] if len(sys.argv)>1 else "before"
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp in [("desktop",{"width":1440,"height":900}),("mobile",{"width":390,"height":844})]:
    ctx=b.new_context(viewport=vp)
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(1200)
    pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(1500)
    info=pg.evaluate("""()=>({anims:document.getAnimations().filter(a=>a.playState==='running').length,
      dotCanvas:!!document.getElementById('paw3d'),
      points:(window.__paw3d&&window.__paw3d.points())||0,
      parcel:!!document.querySelector('.parcel3d'),
      parcelFaces:document.querySelectorAll('.parcel-face').length,
      parcelAnim:(()=>{const e=document.querySelector('.parcel3d');return e?getComputedStyle(e).animationName:'none'})(),
      quality:document.documentElement.dataset.quality||'n/a',
      overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth})""")
    idle=pg.evaluate(MEASURE,4000)
    pg.screenshot(path=f"audit/shaped3d-{tag}-{name}.png")
    out[name]={**info,"idle":idle,"errors":errors}
    ctx.close()
  # reduced motion + dark checks
  ctx=b.new_context(viewport={"width":390,"height":844},reduced_motion="reduce",color_scheme="dark")
  pg=ctx.new_page(); errors=[]
  pg.on("pageerror",lambda e: errors.append(str(e)))
  pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(1200)
  out["reduced_dark"]=pg.evaluate("""()=>{const e=document.querySelector('.parcel3d');
    return{parcel:!!e,anim:e?getComputedStyle(e).animationName:'none',
    dotCanvas:!!document.getElementById('paw3d'),
    overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth}}""")
  out["reduced_dark"]["errors"]=errors
  pg.screenshot(path=f"audit/shaped3d-{tag}-reduced-dark.png")
  ctx.close(); b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
