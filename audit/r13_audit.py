import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8773","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1.2); BASE="http://127.0.0.1:8773/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","lab","add","more"]
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("tablet",{"width":1024,"height":768},False),("mobile",{"width":390,"height":844},False),("small320",{"width":320,"height":640},False),("dark",{"width":1440,"height":900},True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="networkidle")
    pg.evaluate("localStorage.removeItem('pawloop')"); pg.reload(wait_until="networkidle")
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="networkidle")
    pg.wait_for_timeout(700); ov={}
    for s in SCREENS:
      pg.evaluate(f"screen='{s}';render()"); pg.wait_for_timeout(600)
      ov[s]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
      if name in ("desktop","mobile","dark") or s in ("today","lab","evidence"):
        pg.screenshot(path=f"audit/r13-{name}-{s}.png")
    out[name]={"overflow":ov,"errors":errors}
    if name=="desktop":
      c={}
      c["model"]=pg.evaluate("({v:MODEL.model_version,trees:MODEL.trees.length,auc:MODEL.metrics_test.auc,lr:MODEL.metrics_logistic_baseline_test.auc,cv:MODEL.cv_auc_train_5fold})")
      c["risks"]=pg.evaluate("S.animals.map(a=>a.name+' risk '+Math.round(risk(a)*100)+'% prio '+priority(a))")
      c["queue"]=pg.evaluate("queue().map(a=>a.name)")
      # Lab interaction: Rocky levers
      pg.evaluate("selected=S.animals.find(a=>a.name==='Rocky').id;lab=null;screen='lab';render()"); pg.wait_for_timeout(600)
      c["labBefore"]=pg.evaluate("document.querySelector('#labResults').innerText.slice(0,420)")
      pg.evaluate("""()=>{const set=(id,v)=>{const e=document.querySelector(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))};
        set('#labPhotos',8);set('#labDesc',120);set('#labShare',60)}""")
      pg.click("[data-lab-toggle='health']"); pg.wait_for_timeout(500)
      c["labAfter"]=pg.evaluate("document.querySelector('#labResults').innerText.slice(0,420)")
      pg.screenshot(path="audit/r13-desktop-lab-scenario.png",full_page=True)
      pg.click("#labApply"); pg.wait_for_timeout(600)
      c["applied"]=pg.evaluate("({rocky:S.animals.find(a=>a.name==='Rocky'),ledger:S.ledger[0],toast:document.querySelector('#toast').textContent})")
      # fund + allocator still work with new model
      pg.evaluate("screen='today';render()"); pg.wait_for_timeout(500)
      c["hero"]=pg.evaluate("({name:document.querySelector('.hero-name')?.textContent,ring:document.querySelector('.score-ring')?.innerText})")
      # corrupt storage recovery
      pg.evaluate("localStorage.setItem('pawloop','{broken json')"); pg.reload(wait_until="networkidle"); pg.wait_for_timeout(600)
      c["corruptRecovery"]=pg.evaluate("S.animals.length+' animals, queue top '+queue()[0].name")
      # FPS during nav tour
      c["fps"]=pg.evaluate("""async()=>{let frames=0;const t0=performance.now();
        await new Promise(res=>{const tick=()=>{frames++;if(performance.now()-t0<2000)requestAnimationFrame(tick);else res()};requestAnimationFrame(tick);
        ['triage','lab','evidence','today'].forEach((s,i)=>setTimeout(()=>{screen=s;render()},i*450))});
        return Math.round(frames/2*10)/10}""")
      out["checks"]=c
    ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1,default=str))
