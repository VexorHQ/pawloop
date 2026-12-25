import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8794","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8794/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","campaign","add","more"]
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),("dark",{"width":1440,"height":900},True),("small320",{"width":320,"height":700},False)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(500)
    pg.evaluate("localStorage.clear()"+(";localStorage.setItem('pawloop-theme','dark')" if dark else ""))
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
    c={"screens":{}}
    for sc in SCREENS:
        pg.evaluate(f"location.hash='#/{sc}'"); pg.wait_for_timeout(450)
        c["screens"][sc]={
          "overflow":pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth"),
          "undef":pg.evaluate("/undefined|NaN|\\[object/.test(document.querySelector('#screen').innerText)"),
          "empty":pg.evaluate("document.querySelector('#screen').innerText.trim().length<20"),
        }
    pg.evaluate("location.hash='#/today'"); pg.wait_for_timeout(900)
    c["rail_bg"]=pg.evaluate("getComputedStyle(document.querySelector('#rail')).backgroundImage")
    c["strip_bg"]=pg.evaluate("getComputedStyle(document.querySelector('#strip')).backgroundColor")
    c["primary"]=pg.evaluate("(()=>{const e=document.querySelector('.btn.primary');return e?[getComputedStyle(e).backgroundImage,getComputedStyle(e).color]:null})()")
    pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r30-{name}-today.png")
    pg.evaluate("location.hash='#/donor'"); pg.wait_for_timeout(1000)
    pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r30-{name}-donor.png")
    c["errors"]=errors; out[name]=c; ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
