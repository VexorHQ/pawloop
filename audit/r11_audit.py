import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8771","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1.2); BASE="http://127.0.0.1:8771/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","add","more"]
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
    pg.wait_for_timeout(700)
    ov={}
    for s in SCREENS:
      pg.evaluate(f"screen='{s}';render()"); pg.wait_for_timeout(950)
      ov[s]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
      if name in ("desktop","mobile","dark") or s in ("today","evidence","ledger"):
        pg.screenshot(path=f"audit/r11-{name}-{s}.png")
    checks={}
    if name=="desktop":
      pg.evaluate("screen='today';render()"); pg.wait_for_timeout(400)
      checks=pg.evaluate("""()=>({
        kpi:document.querySelectorAll('.impact-ribbon .kpi').length,
        allocRows:document.querySelectorAll('.alloc-row').length,
        stackSegs:document.querySelectorAll('.alloc-stack i').length,
        warroom:!!document.querySelector('.alloc.warroom'),
        signalMeters:document.querySelectorAll('.signal-meter').length,
        strip:document.querySelector('#strip').innerText,
        allocHead:document.querySelector('.alloc').innerText.slice(0,420),
        orders:Object.fromEntries(Object.keys(ALLOC_STRATEGIES).map(k=>[k,allocQueue(k).map(r=>r.a.name+':'+r.s.total)])),
        rocky:allocScore(S.animals.find(a=>a.name==='Rocky'),'medical'),
        misoFoster:fosterSignal(S.animals.find(a=>a.name==='Miso')),
        plan300:allocPlan(300,'balanced').rows.map(r=>r.a.name+' RM'+r.give+' moved '+r.moved),
        donorTop:donorMatches()[0].a.name+' | '+donorMatches()[0].why})""")
      # strategy switch via real click
      pg.click("[data-alloc-strategy='medical']"); pg.wait_for_timeout(450)
      checks['afterMedicalClick']=pg.evaluate("allocStrategy+' | '+document.querySelector('.alloc-row').innerText.slice(0,180)")
      pg.screenshot(path="audit/r11-desktop-allocator.png",full_page=True)
      # slider + commit
      pg.evaluate("const r=document.querySelector('#allocRange');r.value=500;r.dispatchEvent(new Event('input',{bubbles:true}))")
      pg.wait_for_timeout(400)
      pg.click("#allocCommit"); pg.wait_for_timeout(500)
      checks['ledgerTop']=pg.evaluate("S.ledger[0].label+' | '+S.ledger[0].evidence")
      checks['toast']=pg.evaluate("document.querySelector('#toast').textContent")
      # add form fields + preview
      pg.evaluate("screen='add';render()"); pg.wait_for_timeout(300)
      pg.fill("#fName","Teh"); pg.select_option("#fMed","high"); pg.fill("#fFosterBy","1")
      pg.wait_for_timeout(300)
      checks['addPreview']=pg.evaluate("document.querySelector('#addPreview').innerText")
      pg.screenshot(path="audit/r11-desktop-add-preview.png")
      # foster order deadline-first
      pg.evaluate("screen='foster';render()"); pg.wait_for_timeout(300)
      checks['fosterQueue']=pg.evaluate("[...document.querySelectorAll('.col-queue .qrow .qmeta strong')].map(e=>e.innerText)")
    out[name]={"overflow":ov,"errors":errors,"checks":checks}
    ctx.close()
  b.close()
finally:
  srv.terminate()
print(json.dumps(out,indent=1,default=str))
bad=[(n,s,v) for n,d in out.items() for s,v in d["overflow"].items() if v>0]
errs=[(n,e) for n,d in out.items() for e in d["errors"]]
print("OVERFLOW_BAD",bad)
print("ERRORS",errs)
