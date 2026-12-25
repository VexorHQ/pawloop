import subprocess,time,sys
from playwright.sync_api import sync_playwright
ROOT="/home/hatch/workspace/pawloop-r56"
srv=subprocess.Popen([sys.executable,"-m","http.server","8856","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); B="http://127.0.0.1:8856/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","campaign","add","more"]
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":1000},False),("mobile",{"width":390,"height":844},False),("dark",{"width":390,"height":844},True),("small320",{"width":320,"height":700},False)]:
   ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
   pg=ctx.new_page(); errs=[]
   pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
   pg.on("pageerror",lambda e:errs.append(str(e)))
   bad=[]
   for s in SCREENS:
    pg.goto(B+"#/"+s,wait_until="domcontentloaded"); pg.wait_for_timeout(450)
    d=pg.evaluate("""()=>({ov:document.documentElement.scrollWidth-innerWidth,
      txt:document.body.innerText.length,
      undef:/undefined|NaN|\\[object/.test(document.body.innerText)})""")
    if d["ov"]>0 or d["undef"] or d["txt"]<200: bad.append((s,d))
    if name in ("mobile","desktop","dark"):
     pg.screenshot(path=f"{ROOT}/audit/r56-{name}-{s}.png")
   # bentuk terukur: radius asimetris + tekstur anyaman pada permukaan kunci
   pg.goto(B+"#/today",wait_until="domcontentloaded"); pg.wait_for_timeout(600)
   shapes=pg.evaluate("""()=>{
     const g=q=>{const e=document.querySelector(q);if(!e)return null;const c=getComputedStyle(e);
       return {r:c.borderRadius,img:c.backgroundImage.slice(0,40),clip:c.clipPath.slice(0,30)}};
     return {btn:g('.btn'),strip:g('#strip'),qrow:g('.qrow'),hero:g('.hero-wrap'),
             ring:g('.score-ring'),alloc:g('.alloc.warroom'),demo:g('.stamp-demo')}}""")
   print(name,"bad",bad,"errors",len(errs),errs[:2])
   print(" shapes",shapes)
   ctx.close()
  b.close()
finally: srv.terminate()
