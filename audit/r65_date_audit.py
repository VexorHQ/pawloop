import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
ROOT="/home/hatch/workspace/pawloop-r61"
srv=subprocess.Popen([sys.executable,"-m","http.server","8865","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); B="http://127.0.0.1:8865/"
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp in [("mobile",{"width":390,"height":844}),("small320",{"width":320,"height":700}),("desktop",{"width":1440,"height":1000})]:
   ctx=b.new_context(viewport=vp,is_mobile=name!="desktop",has_touch=name!="desktop")
   pg=ctx.new_page(); errs=[]
   pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
   pg.on("pageerror",lambda e:errs.append(str(e)))
   pg.goto(B+"#/add",wait_until="domcontentloaded"); pg.wait_for_timeout(900)
   d=pg.evaluate("""()=>{
     const fields=[...document.querySelectorAll('#addForm .grid2 .field input,#addForm .grid2 .field select')]
       .map(el=>{const r=el.getBoundingClientRect();return {id:el.id,w:Math.round(r.width),h:Math.round(r.height)}});
     const date=document.querySelector('#fFosterDue');
     const cs=getComputedStyle(date);
     date.scrollIntoView({block:'center'});
     return {fields,date:fields.find(f=>f.id=='fFosterDue'),
       appearance:cs.webkitAppearance||cs.appearance,padding:cs.padding,
       ov:document.documentElement.scrollWidth-innerWidth,
       label:document.querySelector('label[for=fFosterDue]')?.innerText};
   }""")
   pg.wait_for_timeout(350)
   pg.screenshot(path=f"{ROOT}/audit/r65-{name}-add-date.png")
   hs={f["h"] for f in d["fields"]}
   # grid2: semua field sepasang kolom, lebar kolom sama kecuali baris terakhir full
   pair_ws={f["w"] for f in d["fields"][:-1]}
   print(name,json.dumps({"date":d["date"],"heights":sorted(hs),"pairWidths":sorted(pair_ws),
     "appearance":d["appearance"],"padding":d["padding"],"ov":d["ov"],"label":d["label"]}),"errors",errs[:3])
   assert hs=={45} and len(pair_ws)==1 and d["date"]["w"] in pair_ws and d["ov"]==0 and not errs, d
  print("R65 DATE EQUAL PASS")
finally:
 srv.terminate()
