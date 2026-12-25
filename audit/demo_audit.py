import subprocess,time,sys,json,re
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8796","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8796/"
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
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(400)
    # seed legacy saved data containing demo words, to prove migration cleans it
    pg.evaluate("""()=>{localStorage.clear();
      const legacy={animals:[{id:'a1',name:'Rocky',species:'dog',age:4,size:'medium',sex:'male',sterilized:true,vaccinated:true,photos:3,desc:40,health:true,wait:121,med:'high',region:'Kuala Lumpur',need:'Dental care',target:300,raised:180,img:'img/rocky.jpg',story:'Representative demo photo'}],
      ledger:[{id:'l1',type:'donation_demo',label:'Rocky (demo)',amount:40,evidence:'Passport #demo-104',status:'confirmed'}]};
      localStorage.setItem('pawloop',JSON.stringify(legacy));}""")
    if dark: pg.evaluate("localStorage.setItem('pawloop-theme','dark')")
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
    c={}
    for sc in SCREENS:
        pg.evaluate(f"location.hash='#/{sc}'"); pg.wait_for_timeout(900)
        body=pg.evaluate("document.body.innerText")
        head=pg.evaluate("document.querySelector('#headbar').textContent")
        c[sc]={"overflow":pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth"),
               "demo_outside_headbar":len(re.findall(r'(?i)\bdemo\b',body))-len(re.findall(r'(?i)\bdemo\b',head)),
               "demo_in_headbar":len(re.findall(r'(?i)\bdemo\b',head)),
               "undefined":("undefined" in body or "NaN" in body)}
        if sc in ("today","donor","ledger"):
            pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/demo-{name}-{sc}.png")
    # fund click -> toast must not contain demo
    pg.evaluate("location.hash='#/today'"); pg.wait_for_timeout(600)
    btn=pg.query_selector("[data-fund]")
    toast=""
    if btn:
        btn.click(); pg.wait_for_timeout(500)
        toast=pg.evaluate("document.querySelector('#toast').innerText")
    c["_toast"]=toast
    c["_toast_demo"]=len(re.findall(r'(?i)\bdemo\b',toast))
    c["_errors"]=errors; out[name]=c; ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps({n:{k:v for k,v in c.items() if k!="_errors"} for n,c in out.items()},indent=1))
bad=[(n,sc,v) for n,c in out.items() for sc,v in c.items() if isinstance(v,dict) and (v["demo_outside_headbar"] or v["overflow"] or v["undefined"] or v["demo_in_headbar"]!=1)]
print("BAD:",bad)
print("TOAST_DEMO:",[out[n]["_toast_demo"] for n in out],"ERROR_COUNT:",[len(out[n]["_errors"]) for n in out],"ERROR_SAMPLE:",[out[n]["_errors"][:2] for n in out])
