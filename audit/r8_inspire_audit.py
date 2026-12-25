import json, subprocess, time, sys
from playwright.sync_api import sync_playwright

srv = subprocess.Popen([sys.executable,"-m","http.server","8767","--bind","127.0.0.1"],
                       cwd="/home/hatch/workspace/pawloop", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
BASE="http://127.0.0.1:8767/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","add","more"]
results=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch()
    for name,vp,dark in [("desktop",{"width":1440,"height":900},False),
                         ("mobile",{"width":390,"height":844},False),
                         ("dark",{"width":1440,"height":900},True)]:
      ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
      pg=ctx.new_page(); errors=[]
      pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
      pg.on("pageerror",lambda e: errors.append(str(e)))
      pg.goto(BASE,wait_until="networkidle")
      if dark:
        pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="networkidle")
      # smooth proof: FPS + long frames + CLS during nav tour + scroll
      perf=pg.evaluate("""async()=>{
        let frames=0,long=0,last=performance.now(),cls=0;
        try{new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)cls+=e.value}).observe({type:'layout-shift',buffered:true})}catch(e){}
        const t0=performance.now();
        await new Promise(res=>{function f(t){frames++;if(t-last>34)long++;last=t;
          if(t-t0<2600)requestAnimationFrame(f);else res()}requestAnimationFrame(f);
          const scr=['triage','foster','donor','quest','today'];let i=0;
          const iv=setInterval(()=>{document.querySelector(`[data-go="${scr[i++%scr.length]}"]`)?.click();
            scrollTo({top:600,behavior:'smooth'});setTimeout(()=>scrollTo({top:0,behavior:'smooth'}),350);
            if(i>=5)clearInterval(iv)},480);});
        const secs=(performance.now()-t0)/1000;
        return {fps:Math.round(frames/secs*10)/10,frames,longFrames:long,cls:Math.round(cls*1000)/1000};
      }""")
      pg.wait_for_timeout(900)
      checks=pg.evaluate("""()=>{
        const ind=document.querySelector('#rail .nav-indicator, #tabbar .nav-indicator');
        const act=document.querySelector('#rail .nav-btn.active, #tabbar .nav-btn.active');
        let indOk=false;
        if(ind&&act){const a=ind.getBoundingClientRect(),c=act.getBoundingClientRect();
          indOk=Math.abs(a.left-c.left)<3&&Math.abs(a.top-c.top)<3&&Math.abs(a.width-c.width)<3;}
        return {motion:!!window.__pawMotion,inspire:!!window.__pawInspire,halftone:!!document.querySelector('#halftone'),bloom:!!document.querySelector('#bloom'),lamp:!!document.querySelector('#lamp'),kinWords:document.querySelectorAll('.kin-word').length,ring:getComputedStyle(document.querySelector('.score')||document.body).getPropertyValue('--ring'),indicator:indOk,
          stagger:document.querySelectorAll('.motion-in,.reveal').length,
          counted:document.querySelectorAll('[data-counted]').length};
      }""")
      # headbar shrink check
      pg.evaluate("scrollTo(0,900)"); pg.wait_for_timeout(500)
      shrink=pg.evaluate("document.querySelector('#headbar').classList.contains('shrunk')")
      pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(400)
      for s in SCREENS:
        if name=="mobile" and s not in ("today","more","ledger","evidence"): continue
        if name=="dark" and s not in ("today","evidence"): continue
        pg.evaluate(f"document.querySelector('[data-go=\"{s}\"]')?.click()")
        pg.wait_for_timeout(950)
        overflow=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
        pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r8-{name}-{s}.png")
        results.append({"view":name,"screen":s,"overflow":overflow,"errors":list(errors)})
        errors.clear()
      results.append({"view":name,"perf":perf,"checks":checks,"headbarShrink":shrink})
      ctx.close()
    # reduced motion
    ctx=b.new_context(viewport={"width":390,"height":844},reduced_motion="reduce")
    pg=ctx.new_page(); errs=[]
    pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.goto(BASE,wait_until="networkidle"); pg.wait_for_timeout(600)
    rm=pg.evaluate("""()=>({reduce:window.__pawMotion?.reduce(),
      revealHidden:[...document.querySelectorAll('.reveal')].filter(e=>getComputedStyle(e).opacity==='0').length,
      overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth})""")
    pg.screenshot(path="/home/hatch/workspace/pawloop/audit/r8-mobile-reduced.png")
    results.append({"view":"reduced-motion","rm":rm,"errors":errs})
    ctx.close(); b.close()
finally:
  srv.terminate()
print(json.dumps(results,indent=1))
bad=[r for r in results if r.get("overflow",0)>0 or r.get("errors")]
print("BAD:",json.dumps(bad))
