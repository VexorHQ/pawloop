import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
ROOT="/home/hatch/workspace/pawloop-add"
srv=subprocess.Popen([sys.executable,"-m","http.server","8862","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); B="http://127.0.0.1:8862/"
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp in [("mobile",{"width":390,"height":844}),("desktop",{"width":1440,"height":1000}),("small320",{"width":320,"height":700})]:
   ctx=b.new_context(viewport=vp)
   pg=ctx.new_page(); errs=[]
   pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
   pg.on("pageerror",lambda e:errs.append(str(e)))
   pg.goto(B+"#/add",wait_until="domcontentloaded"); pg.wait_for_timeout(800)
   d=pg.evaluate("""()=>{
     const el=document.querySelector('#fFosterDue'); const r=el.getBoundingClientRect();
     const nb=document.querySelector('#fTarget')?.getBoundingClientRect();
     el.scrollIntoView({block:'center'});
     return {dateW:Math.round(r.width),dateH:Math.round(r.height),
       neighborW:nb?Math.round(nb.width):null,neighborH:nb?Math.round(nb.height):null,
       ov:document.documentElement.scrollWidth-innerWidth,
       label:document.querySelector('label[for=fFosterDue]')?.innerText};
   }""")
   pg.wait_for_timeout(300)
   pg.screenshot(path=f"{ROOT}/audit/r62-{name}-add-date.png")
   print(name,json.dumps(d),"errors",errs[:3])
   assert d["dateW"]<=152 and d["dateH"]<=38 and d["ov"]==0 and not errs, d
  print("R62 DATE PASS")
finally:
 srv.terminate()
