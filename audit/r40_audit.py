import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8797","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); B="http://127.0.0.1:8797/"
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":1000},False),("mobile",{"width":390,"height":844},False),("dark",{"width":390,"height":844},True),("small320",{"width":320,"height":700},False)]:
   ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
   pg=ctx.new_page(); errs=[]
   pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
   pg.on("pageerror",lambda e:errs.append(str(e)))
   pg.goto(B+"#/evidence",wait_until="domcontentloaded"); pg.wait_for_timeout(900)
   t=pg.evaluate("document.body.innerText")
   ov=pg.evaluate("document.documentElement.scrollWidth-innerWidth")
   gross=pg.inner_text("#costGross"); fees=pg.inner_text("#costFees"); net=pg.inner_text("#costNet")
   # move donors slider to 40 -> gross 1400+65+210=1675
   pg.evaluate("const i=document.querySelector('#cost-donors');i.value=40;i.dispatchEvent(new Event('input',{bubbles:true}))")
   pg.wait_for_timeout(200); gross2=pg.inner_text("#costGross")
   checks=all(x in t for x in ["Data Science & Modeling","30%","Impact & Viability","Official slice audit","0.6691","Margin calculator","RM975"])
   demo_out=pg.evaluate("(()=>{const c=document.body.cloneNode(true);c.querySelectorAll('#headbar,.headbar,header').forEach(e=>e.remove());return (c.innerText.match(/demo/gi)||[]).length})()")
   print(name,"overflow",ov,"errors",len(errs),"criteria",checks,"gross",gross,"fees",fees,"net",net,"gross40",gross2,"demo_outside_headbar",demo_out,errs[:2])
   pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r40-{name}-evidence.png",full_page=False)
   ctx.close()
  b.close()
finally: srv.terminate()
