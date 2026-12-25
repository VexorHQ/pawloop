import subprocess,time,sys,json,re
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8798","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8798/"
SCREENS=["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),
                       ("mobile",{"width":390,"height":844},False),
                       ("dark",{"width":390,"height":844},True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(500)
    pg.evaluate("localStorage.clear()"+(";localStorage.setItem('pawloop-theme','dark')" if dark else ""))
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
    out[name]={}
    for s in SCREENS:
        pg.evaluate(f"location.hash='#/{s}'"); pg.wait_for_timeout(650)
        m=pg.evaluate("""()=>{const sc=document.querySelector('#screen');
          const panel=sc.querySelector('.panel');
          const cs=panel?getComputedStyle(panel):null;
          const txt=sc.innerText;
          return {screen:sc.dataset.screen,chars:txt.length,
           overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
           undef:/undefined|NaN|\\[object/.test(txt),
           demo_outside:(txt.match(/demo/gi)||[]).length,
           panel_shadow:cs?cs.boxShadow.slice(0,60):null,
           page_var:getComputedStyle(sc).getPropertyValue('--page').trim(),
           imgs_broken:[...sc.querySelectorAll('img')].filter(i=>i.complete&&i.naturalWidth===0).length};}""")
        out[name][s]=m
        pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r38-{name}-{s}.png")
    out[name]["_errors"]=errors
    ctx.close()
  b.close()
finally:
 srv.terminate()
bad=[]
for vp in out:
 for s in SCREENS:
  m=out[vp][s]
  if m["overflow"]!=0 or m["undef"] or m["chars"]<150 or m["demo_outside"]!=0 or m["imgs_broken"]: bad.append((vp,s,m))
 print(vp,"errors",out[vp]["_errors"],"page_vars",{s:out[vp][s]["page_var"] for s in SCREENS})
print("BAD",json.dumps(bad))
print("chars",{vp:{s:out[vp][s]["chars"] for s in SCREENS} for vp in out})
