import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8799","--bind","127.0.0.1"],cwd="/tmp/pawloop-r50",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); B="http://127.0.0.1:8799/"
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":1000},False),("mobile",{"width":390,"height":844},False),("dark",{"width":390,"height":844},True),("small320",{"width":320,"height":700},False)]:
   ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light",accept_downloads=True)
   pg=ctx.new_page(); errs=[]
   pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
   pg.on("pageerror",lambda e:errs.append(str(e)))
   pg.goto(B+"#/evidence",wait_until="domcontentloaded"); pg.wait_for_timeout(900)
   t=pg.evaluate("document.body.innerText")
   ov=pg.evaluate("document.documentElement.scrollWidth-innerWidth")
   checks=all(x in t for x in ["Decision value","Expected long-waiters in top 3","Brier skill","Why this animal ranks here","Input coverage","Download evidence pack","Break-even donors","Net after human support","Sensitivity"])
   saved0=pg.inner_text("#impactSaved")
   pg.evaluate("const i=document.querySelector('#impactCut');i.value=50;i.dispatchEvent(new Event('input',{bubbles:true}))")
   pg.wait_for_timeout(150); saved1=pg.inner_text("#impactSaved")
   gross=pg.inner_text("#costGross"); net=pg.inner_text("#costNet"); be=pg.inner_text("#costBreakEven")
   pg.evaluate("const i=document.querySelector('#cost-support');i.value=500;i.dispatchEvent(new Event('input',{bubbles:true}))")
   pg.wait_for_timeout(150); be2=pg.inner_text("#costBreakEven"); ns=pg.inner_text("#costNetSupport")
   dl=None
   if name=="mobile":
    with pg.expect_download(timeout=5000) as d: pg.click("#evidencePackBtn")
    dl=d.value.suggested_filename; d.value.save_as("/tmp/r50-evidence-pack.json")
    pack=json.load(open("/tmp/r50-evidence-pack.json"))
    dl=(dl,pack["official_oof"]["auc"],len(pack["live_queue"]),pack["decision_value"])
   demo_out=pg.evaluate("(()=>{const c=document.body.cloneNode(true);c.querySelectorAll('#headbar,.headbar,header').forEach(e=>e.remove());return (c.innerText.match(/demo/gi)||[]).length})()")
   print(name,"overflow",ov,"errors",len(errs),"checks",checks,"saved20",saved0,"saved50",saved1,"gross",gross,"net",net,"breakeven0",be,"breakeven500",be2,"netSupport500",ns,"demo_out",demo_out,"download",dl,errs[:2])
   pg.evaluate("document.querySelector('#impactCut').scrollIntoView()"); pg.wait_for_timeout(300)
   pg.screenshot(path=f"/tmp/pawloop-r50/audit/r50-{name}-evidence.png")
   ctx.close()
  b.close()
finally: srv.terminate()
