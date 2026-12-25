import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8797","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8797/"
SCREENS=["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
R={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),("dark",{"width":390,"height":844},True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); errs=[]
    pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(600)
    pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
    if dark:
        pg.evaluate("document.documentElement.dataset.theme='dark'"); pg.wait_for_timeout(300)
    for s in SCREENS:
        pg.evaluate(f"location.hash='#/{s}'"); pg.wait_for_timeout(650)
        d=pg.evaluate("""()=>{
          const ov=document.documentElement.scrollWidth-document.documentElement.clientWidth;
          const t=document.querySelector('#main').innerText;
          let framed=0,panels=0,panelFramed=0;
          document.querySelectorAll('#screen *').forEach(e=>{
            const r=e.getBoundingClientRect(); if(r.width<40||r.height<24) return;
            const c=getComputedStyle(e);
            const bw=['borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth'].map(k=>parseFloat(c[k])||0);
            if(bw.every(v=>v>0)&&c.borderTopStyle!=='none') framed++;
          });
          document.querySelectorAll('#screen .panel').forEach(e=>{
            panels++; const c=getComputedStyle(e);
            if((parseFloat(c.borderTopWidth)||0)>0||c.boxShadow!=='none') panelFramed++;
          });
          return {ov,len:t.length,framed,panels,panelFramed,
            bad:['undefined','NaN','[object'].filter(w=>t.includes(w))};
        }""")
        ok=d["ov"]==0 and d["len"]>200 and not d["bad"]
        R[f"{name}:{s}"]=("PASS" if ok else "FAIL")+f" ov={d['ov']} text={d['len']} framed={d['framed']} panels={d['panels']} panelFramed={d['panelFramed']} bad={d['bad']}"
        pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r45-{name}-{s}.png")
    R[f"{name}:console"]=("PASS" if not [e for e in errs if "ViewTransition" not in e] else "FAIL")+f" {errs[:3]}"
    ctx.close()
  b.close()
finally:
 srv.terminate()
fails=[k for k,v in R.items() if v.startswith("FAIL")]
for k,v in R.items(): print(k,v)
print("TOTAL",len(R),"FAIL",len(fails),fails)
