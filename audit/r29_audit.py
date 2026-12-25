import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8794","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8794/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","campaign","add","more"]
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),("dark",{"width":390,"height":844},True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(500)
    pg.evaluate("localStorage.clear()"+(";localStorage.setItem('pawloop-theme','dark')" if dark else ""))
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(700)
    res={}
    for s in SCREENS:
        pg.evaluate(f"location.hash='#/{s}'"); pg.wait_for_timeout(650)
        pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(250)
        res[s]={
          "screen":pg.evaluate("screen"),
          "overflow":pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth"),
          "undefined":pg.evaluate("/undefined|NaN|\\[object/.test(document.querySelector('#screen').innerText)"),
          "broken_imgs":pg.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth===0).length"),
          "panels":pg.evaluate("document.querySelectorAll('#screen .panel').length"),
          "qrow_boxed":pg.evaluate("[...document.querySelectorAll('.qrow')].filter(e=>getComputedStyle(e).borderTopWidth!=='0px').length"),
          "kpi_boxed":pg.evaluate("[...document.querySelectorAll('.kpi,.sprint-kpi')].filter(e=>getComputedStyle(e).backgroundColor!=='rgba(0, 0, 0, 0)').length"),
        }
        pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r29-{name}-{s}.png")
    res["_errors"]=errors
    out[name]=res; ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
bad=[(n,s,v) for n,r in out.items() for s,v in r.items() if s!="_errors" and (v["overflow"]!=0 or v["undefined"] or v["broken_imgs"] or v["screen"]!=s)]
errs={n:r["_errors"] for n,r in out.items() if r["_errors"]}
print("BAD",bad); print("ERRORS",errs)
