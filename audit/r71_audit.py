import subprocess,time,sys,json,os
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
srv=subprocess.Popen([sys.executable,"-m","http.server","8801","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8801/"
SCREENS=["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
tag=sys.argv[1] if len(sys.argv)>1 else "r70"
res={}
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,w,h,dark in [("mobile",390,844,False),("desktop",1440,900,False),("dark",390,844,True),("small320",320,700,False)]:
        ctx=b.new_context(viewport={"width":w,"height":h},color_scheme="dark" if dark else "light")
        pg=ctx.new_page(); errs=[]
        pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
        pg.on("pageerror",lambda e:errs.append(str(e)))
        for s in SCREENS:
            pg.goto(BASE+f"#/{s}",wait_until="networkidle"); pg.wait_for_timeout(450)
            ov=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
            ln=pg.evaluate("document.querySelector('#main').innerText.length")
            bad=pg.evaluate("[\"undefined\",\"NaN\",\"[object\"].filter(w=>document.querySelector('#main').innerText.includes(w))")
            res[f"{name}:{s}"]={"ov":ov,"len":ln,"bad":bad}
            if name in("mobile","desktop","dark") and s in("today","donor","more","add","care","evidence"):
                pg.screenshot(path=f"{ROOT}/audit/{tag}-{name}-{s}.png")
        res[name+":errors"]=errs[:5]
        ctx.close()
    b.close()
srv.terminate()
fails={k:v for k,v in res.items() if isinstance(v,dict) and (v["ov"]>0 or v["bad"])}
print(json.dumps({"fails":fails,"errors":{k:v for k,v in res.items() if k.endswith(":errors") and v},"lens":{k:v["len"] for k,v in res.items() if isinstance(v,dict)}},indent=1))
print("R71 AUDIT","PASS" if not fails else "FAIL")
