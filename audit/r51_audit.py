import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8801","--bind","127.0.0.1"],cwd="/tmp/pawloop-r51",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); B="http://127.0.0.1:8801/"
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
   checks=all(x in t for x in ["Field calibration tracker","Promotion threshold policy","Unit economics per animal","Fur length, deworming","Decision value","Break-even donors"])
   # record outcome via Triage then check tracker
   pg.goto(B+"#/triage",wait_until="domcontentloaded"); pg.wait_for_timeout(500)
   pg.click("[data-outcome='waiting']"); pg.wait_for_timeout(400)
   pg.goto(B+"#/evidence",wait_until="domcontentloaded"); pg.wait_for_timeout(600)
   t2=pg.evaluate("document.body.innerText")
   tracker=("Outcomes recorded" in t2 and "Field Brier" in t2)
   # Add form new fields rescore preview
   pg.goto(B+"#/add",wait_until="domcontentloaded"); pg.wait_for_timeout(500)
   has_fields=pg.evaluate("['fFur','fDeworm','fVideos','fFee','fQty'].every(id=>!!document.getElementById(id))")
   prev0=pg.inner_text("#addPreview")
   pg.select_option("#fFur","long"); pg.fill("#fVideos","3"); pg.fill("#fFee","200")
   pg.evaluate("document.querySelector('#addForm').dispatchEvent(new Event('input',{bubbles:true}))")
   pg.wait_for_timeout(300); prev1=pg.inner_text("#addPreview")
   ov2=pg.evaluate("document.documentElement.scrollWidth-innerWidth")
   print(name,"overflow",ov,ov2,"errors",len(errs),"checks",checks,"tracker",tracker,"fields",has_fields,"preview_changed",prev0!=prev1,errs[:2])
   pg.goto(B+"#/evidence",wait_until="domcontentloaded"); pg.wait_for_timeout(700)
   pg.screenshot(path=f"/tmp/pawloop-r51/audit/r51-{name}-evidence.png")
   ctx.close()
  b.close()
finally: srv.terminate()
