import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8797","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8797/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","add","more","lab","sprint"]
MEASURE="""async (ms)=>{const frames=[];let last=performance.now(),long=0,cls=0;
 try{new PerformanceObserver(l=>{for(const e of l.getEntries())if(e.duration>50)long++}).observe({entryTypes:['longtask']})}catch(e){}
 try{new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)cls+=e.value}).observe({entryTypes:['layout-shift']})}catch(e){}
 await new Promise(res=>{function f(t){frames.push(t-last);last=t;if(t-frames._t0<ms)requestAnimationFrame(f);else res()}frames._t0=performance.now();requestAnimationFrame(f)});
 frames.shift();frames.sort((a,b)=>a-b);
 const p=q=>frames.length?+frames[Math.min(frames.length-1,Math.floor(frames.length*q))].toFixed(1):0;
 return {fps:+(1000/(frames.reduce((a,b)=>a+b,0)/Math.max(1,frames.length))).toFixed(1),p50:p(.5),p95:p(.95),worst:p(1),longtasks:long,cls:+cls.toFixed(3),
  anims:document.getAnimations().filter(a=>a.playState==='running').length,
  infinite:document.getAnimations().filter(a=>a.playState==='running'&&a.effect&&a.effect.getTiming().iterations===Infinity).length}}"""
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dsf in [("desktop",{"width":1440,"height":900},1),("mobile",{"width":390,"height":844},3)]:
    ctx=b.new_context(viewport=vp,device_scale_factor=dsf,is_mobile=(name=="mobile"),has_touch=(name=="mobile"))
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.evaluate("localStorage.clear()")
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(1200)
    c={}
    c["idle"]=pg.evaluate(MEASURE,2000)
    # scroll test
    pg.evaluate("""async()=>{for(let y=0;y<document.body.scrollHeight;y+=300){scrollTo(0,y);await new Promise(r=>setTimeout(r,50))}}""")
    c["after_scroll_headbar"]=pg.evaluate("""(()=>{const h=document.querySelector('#headbar');const r=h.getBoundingClientRect();
      return {bottom:Math.round(r.bottom),hidden:h.classList.contains('head-hidden'),vis:getComputedStyle(h).visibility}})()""")
    pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(600)
    # per screen: anims, overflow, overlap of fixed chrome with content, errors
    c["screens"]={}
    for s in SCREENS:
        pg.evaluate(f"location.hash='#/{s}'"); pg.wait_for_timeout(650)
        c["screens"][s]=pg.evaluate("""(()=>{const scr=document.querySelector('#screen');
          const running=document.getAnimations().filter(a=>a.playState==='running');
          const names={};running.forEach(a=>{const n=a.animationName||'(transition)';names[n]=(names[n]||0)+1});
          const revealStuck=[...document.querySelectorAll('.reveal:not(.revealed)')].filter(e=>{const r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}).length;
          const invisible=[...scr.querySelectorAll('.panel,.qrow')].filter(e=>getComputedStyle(e).opacity==='0').length;
          return {overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
            anims:running.length,names,revealStuck,invisible,
            screenOpacity:getComputedStyle(scr).opacity}})()""")
    # nav indicator alignment after rapid switching
    pg.evaluate("location.hash='#/today'"); pg.wait_for_timeout(700)
    for s in ["triage","donor","today"]:
        sel=f"#rail [data-go='{s}']" if name=="desktop" else f"#tabbar [data-go='{s}']"
        try: pg.click(sel,timeout=2000)
        except Exception: pass
        pg.wait_for_timeout(120)
    pg.wait_for_timeout(900)
    c["indicator"]=pg.evaluate("""(()=>{const nav=document.querySelector('#rail').offsetParent?document.querySelector('#rail'):document.querySelector('#tabbar');
      const ind=nav.querySelector('.nav-indicator'),act=nav.querySelector('.nav-btn.active');
      if(!ind||!act)return null;const a=act.getBoundingClientRect(),n=nav.getBoundingClientRect();
      const m=new DOMMatrix(getComputedStyle(ind).transform);
      return {dx:Math.round(m.e-(a.left-n.left-nav.scrollLeft)),dy:Math.round(m.f-(a.top-n.top-nav.scrollTop)),
        dw:Math.round(ind.getBoundingClientRect().width-a.width),dh:Math.round(ind.getBoundingClientRect().height-a.height),
        active:act.dataset.go,on:ind.classList.contains('on')}})()""")
    c["nav_perf"]=pg.evaluate(MEASURE,1500)
    # orbit + parcel presence/movement
    c["orbit"]=pg.evaluate("""(()=>{const ring=document.querySelector('.orbit-ring');const parcel=document.querySelector('.parcel3d-cube');
      return {ring:!!ring,tiles:document.querySelectorAll('.orbit-tile').length,
       ringAnim:ring?getComputedStyle(ring).animationName:null,
       parcel:!!parcel,parcelAnim:parcel?getComputedStyle(parcel).animationName:null}})()""")
    # icon draw on active
    c["icon_draw"]=pg.evaluate("""(()=>{const s=document.querySelector('#rail .nav-btn.active svg path,#tabbar .nav-btn.active svg path');
      return s?{anim:getComputedStyle(s).animationName,dash:getComputedStyle(s).strokeDasharray}:null})()""")
    # hover ungated check (mobile): transforms on hover rules
    c["errors"]=errors
    pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/animbug-{name}-today.png")
    out[name]=c; ctx.close()
  # reduced motion
  ctx=b.new_context(viewport={"width":390,"height":844},reduced_motion="reduce")
  pg=ctx.new_page(); pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(1000)
  out["reduced"]=pg.evaluate("""(()=>({running:document.getAnimations().filter(a=>a.playState==='running').length,
    names:[...new Set(document.getAnimations().filter(a=>a.playState==='running').map(a=>a.animationName||'(transition)'))],
    invisible:[...document.querySelectorAll('#screen .panel,#screen .qrow')].filter(e=>getComputedStyle(e).opacity==='0').length}))()""")
  pg.screenshot(path="/home/hatch/workspace/pawloop/audit/animbug-reduced-today.png")
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
