import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8781","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8781/"
MEASURE="""(ms)=>new Promise(res=>{let frames=0,last=performance.now(),dts=[],t0=last;
 function tick(t){frames++;dts.push(t-last);last=t;
  if(t-t0<ms)requestAnimationFrame(tick);
  else{dts.sort((a,b)=>a-b);res({fps:+(frames/((t-t0)/1000)).toFixed(1),
   p50:+dts[Math.floor(dts.length*.5)].toFixed(1),p95:+dts[Math.floor(dts.length*.95)].toFixed(1),
   worst:+dts[dts.length-1].toFixed(1),frames});}}
 requestAnimationFrame(tick);})"""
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
      backdrop:[...document.querySelectorAll('*')].filter(e=>getComputedStyle(e).backdropFilter!=='none').length,
      nodes:document.querySelectorAll('*').length,
      quality:document.documentElement.dataset.quality||'n/a',
      points:(window.__paw3d&&window.__paw3d.points())||0,
      overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth})""")
    idle=pg.evaluate(MEASURE,4000)
    pg.evaluate("window.scrollTo(0,600)"); pg.wait_for_timeout(300)
    scroll=pg.evaluate("""(ms)=>new Promise(res=>{let frames=0,last=performance.now(),dts=[],t0=last,y=0;
      function tick(t){frames++;dts.push(t-last);last=t;y+=14;window.scrollTo(0,y%2400);
       if(t-t0<ms)requestAnimationFrame(tick);
       else{dts.sort((a,b)=>a-b);res({fps:+(frames/((t-t0)/1000)).toFixed(1),
        p95:+dts[Math.floor(dts.length*.95)].toFixed(1)});}}
      requestAnimationFrame(tick);})""",3000)
    pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(400)
    pg.screenshot(path=f"audit/perf-{name}.png")
    out[name]={**info,"idle":idle,"scroll":scroll,"errors":errors}
    ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
