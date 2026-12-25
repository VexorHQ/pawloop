import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8813","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8813/"
MEASURE="""()=>{const t=document.querySelector('#screen').innerText;
 return {cases:document.querySelectorAll('.care-case').length,
  photos:[...document.querySelectorAll('.care-photo img')].map(i=>i.complete&&i.naturalWidth>0),
  steps:document.querySelectorAll('.care-step').length,
  text_ok:["CareSplit — split the vet bill","Not a diagnosis.","Rocky — Dental disease, eating soft food","Miso — Senior kidney monitoring","Siti — Post-TNR recovery","1. Deposit: Confirmed","5. Follow-up check: Awaiting receipt","Give a RM30 micro-share","Matching pool doubles it — RM30","Upload vet receipt for Rocky (stays in this browser)"].every(x=>t.includes(x)),
  demo_outside_headbar:(t.match(/\\bdemo\\b/gi)||[]).length,
  overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
  undefined:/undefined|NaN/.test(t)};}"""
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),
                       ("mobile",{"width":390,"height":844},False),
                       ("dark",{"width":390,"height":844},True),
                       ("small320",{"width":320,"height":700},False)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(500)
    pg.evaluate("localStorage.clear()"+(";localStorage.setItem('pawloop-theme','dark')" if dark else ""))
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
    pg.evaluate("location.hash='#/care'"); pg.wait_for_timeout(1000)
    m=pg.evaluate(MEASURE); m["errors"]=errors; out[name]=m
    pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/care48-{name}.png",full_page=True)
    if name=="mobile":
        before=pg.evaluate("document.querySelector('.care-pledged').innerText")
        pg.click('.care-case.featured [data-fund]'); pg.wait_for_timeout(800)
        after=pg.evaluate("document.querySelector('.care-pledged').innerText")
        out[name]["pledged_before"]=before; out[name]["pledged_after"]=after
        out[name]["fund_ledger_delta"]=pg.evaluate("JSON.parse(localStorage.getItem('pawloop')).ledger.length")-5
        pg.screenshot(path="/home/hatch/workspace/pawloop/audit/care48-mobile-after-fund.png")
    ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
assert all(v["cases"]==3 and all(v["photos"]) and v["steps"]==15 and v["text_ok"] and v["overflow"]==0 and not v["undefined"] and not v["errors"] for v in out.values())
assert out["mobile"]["fund_ledger_delta"]>=1
print("CARE48 PASS")
