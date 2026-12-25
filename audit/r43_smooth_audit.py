import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8783","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8783/"
MEASURE="""(ms)=>new Promise(res=>{let frames=0,last=performance.now(),dts=[],t0=last;
 function tick(t){frames++;if(t>last)dts.push(t-last);last=t;
  if(t-t0<ms)requestAnimationFrame(tick);
  else{dts.sort((a,b)=>a-b);const q=p=>+dts[Math.min(dts.length-1,Math.floor(dts.length*p))].toFixed(1);
   res({fps:+(frames/((t-t0)/1000)).toFixed(1),p50:q(.5),p95:q(.95),worst:q(1),
   long50:dts.filter(d=>d>50).length,frames});}}
 requestAnimationFrame(tick);})"""
SCROLL="""(ms)=>new Promise(res=>{let frames=0,last=performance.now(),dts=[],t0=last,y=0;
 function tick(t){frames++;if(t>last)dts.push(t-last);last=t;y+=16;window.scrollTo(0,y%2600);
  if(t-t0<ms)requestAnimationFrame(tick);
  else{dts.sort((a,b)=>a-b);const q=p=>+dts[Math.min(dts.length-1,Math.floor(dts.length*p))].toFixed(1);
   res({fps:+(frames/((t-t0)/1000)).toFixed(1),p50:q(.5),p95:q(.95),worst:q(1),
   long50:dts.filter(d=>d>50).length,frames});}}
 requestAnimationFrame(tick);})"""
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp in [("desktop",{"width":1440,"height":900}),("mobile",{"width":390,"height":844}),("small320",{"width":320,"height":700})]:
    ctx=b.new_context(viewport=vp)
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(900)
    pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(1600)
    info=pg.evaluate("""()=>{const bd=[...document.querySelectorAll('*')].filter(e=>{const s=getComputedStyle(e);return s.backdropFilter&&s.backdropFilter!=='none'});
      const area=bd.reduce((a,e)=>{const r=e.getBoundingClientRect();return a+Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,0))*Math.min(r.width,innerWidth)},0);
      const anims=document.getAnimations().filter(a=>a.playState==='running');
      return {anims:anims.length,
      infinite:anims.filter(a=>a.effect&&a.effect.getTiming&&a.effect.getTiming().iterations===Infinity).length,
      backdrop:bd.length,backdropAreaPct:Math.round(area/(innerWidth*innerHeight)*100),
      nodes:document.querySelectorAll('*').length,
      overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
      orbit:!!document.querySelector('.orbit-ring'),parcel:!!document.querySelector('.parcel3d-scene,.parcel3d')}}""")
    idle=pg.evaluate(MEASURE,4000)
    scroll=pg.evaluate(SCROLL,3000)
    pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(500)
    # navigation jank: click through screens while measuring
    nav=pg.evaluate("""(ms)=>new Promise(res=>{let frames=0,last=performance.now(),dts=[],t0=last;
      const screens=['donor','evidence','sprint','more','today'];let i=0;
      const iv=setInterval(()=>{const b=document.querySelector('[data-go="'+screens[i++%screens.length]+'"]');if(b)b.click();},700);
      function tick(t){frames++;if(t>last)dts.push(t-last);last=t;
       if(t-t0<ms)requestAnimationFrame(tick);
       else{clearInterval(iv);dts.sort((a,b)=>a-b);const q=p=>+dts[Math.min(dts.length-1,Math.floor(dts.length*p))].toFixed(1);
        res({fps:+(frames/((t-t0)/1000)).toFixed(1),p95:q(.95),worst:q(1),long50:dts.filter(d=>d>50).length});}}
      requestAnimationFrame(tick);})""",4200)
    pg.wait_for_timeout(600)
    pg.evaluate("window.scrollTo(0,0)")
    pg.screenshot(path=f"audit/r43-{name}-today.png")
    out[name]={**info,"idle":idle,"scroll":scroll,"nav":nav,"errors":errors}
    ctx.close()
  # dark mobile shot
  ctx=b.new_context(viewport={"width":390,"height":844},color_scheme="dark")
  pg=ctx.new_page(); pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(1400)
  pg.evaluate("document.documentElement.dataset.theme='dark'"); pg.wait_for_timeout(500)
  pg.screenshot(path="audit/r43-dark-mobile.png"); ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
