import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
ROOT="/home/hatch/workspace/pawloop-add"
srv=subprocess.Popen([sys.executable,"-m","http.server","8861","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); B="http://127.0.0.1:8861/"
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":1000},False),("mobile",{"width":390,"height":844},False),("dark",{"width":390,"height":844},True),("small320",{"width":320,"height":700},False),("tablet",{"width":820,"height":1000},False)]:
   ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
   pg=ctx.new_page(); errs=[]
   pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
   pg.on("pageerror",lambda e:errs.append(str(e)))
   pg.goto(B+"#/add",wait_until="domcontentloaded"); pg.wait_for_timeout(700)
   d=pg.evaluate("""()=>{
     const els=[...document.querySelectorAll('#screen *')];
     const out=els.filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+1||r.left<-1)})
       .slice(0,12).map(e=>({tag:e.tagName,cls:e.className&&String(e.className).slice(0,40),txt:(e.innerText||e.value||'').slice(0,40),l:Math.round(e.getBoundingClientRect().left),r:Math.round(e.getBoundingClientRect().right)}));
     const small=els.filter(e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);
       return (e.tagName==='BUTTON'||e.tagName==='INPUT'||e.tagName==='SELECT'||e.tagName==='TEXTAREA')&&r.width>0&&r.height<36})
       .map(e=>({id:e.id||e.innerText.slice(0,30),h:Math.round(e.getBoundingClientRect().height),w:Math.round(e.getBoundingClientRect().width)}));
     const clipped=els.filter(e=>e.children.length===0&&e.innerText&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible')
       .slice(0,10).map(e=>({txt:e.innerText.slice(0,50),sw:e.scrollWidth,cw:e.clientWidth}));
     return {ov:document.documentElement.scrollWidth-innerWidth,txt:document.body.innerText.length,
       undef:/undefined|NaN|\\[object/.test(document.body.innerText),out,small,clipped,
       preview:document.querySelector('#addPreview')?.innerText,
       fields:document.querySelectorAll('#addForm input,#addForm select,#addForm textarea').length,
       labels:[...document.querySelectorAll('#screen label')].map(l=>l.innerText.trim()).slice(0,30)};
   }""")
   print(name,json.dumps(d,ensure_ascii=False),"errors",errs[:3])
   pg.screenshot(path=f"{ROOT}/audit/add-{name}.png",full_page=True)
   pg.screenshot(path=f"{ROOT}/audit/add-{name}-top.png")
   ctx.close()
  b.close()
finally: srv.terminate()
