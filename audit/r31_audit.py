import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8795","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8795/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","campaign","add","more"]
CHECK="""()=>{let bad=[];document.querySelectorAll('#screen *').forEach(el=>{
 const txt=(el.childNodes.length&&[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))?(el.innerText||'').trim():'';
 if(!txt||txt.length<2)return;let o=1,n=el;while(n&&n!==document.body){o*=parseFloat(getComputedStyle(n).opacity);n=n.parentElement;}
 const c=getComputedStyle(el).color;const r=el.getBoundingClientRect();
 if(r.width>0&&r.height>0&&(o<0.9||/rgba\\(\\d+, \\d+, \\d+, 0\\)/.test(c)))bad.push(txt.slice(0,40)+' op='+o.toFixed(2)+' '+c);});
 return bad.slice(0,8);}"""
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
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
    c={}
    for sc in SCREENS:
        pg.evaluate(f"location.hash='#/{sc}'"); pg.wait_for_timeout(500)
        pg.evaluate("window.scrollTo(0,document.body.scrollHeight)"); pg.wait_for_timeout(600)
        pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(300)
        c[sc]={"overflow":pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth"),
               "invisible_text":pg.evaluate(CHECK),
               "empty":pg.evaluate("document.querySelector('#screen').innerText.trim().length<20")}
        pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r31-{name}-{sc}.png")
    # Today by role khusus: scroll ke sana + screenshot
    pg.evaluate("location.hash='#/today'"); pg.wait_for_timeout(700)
    pg.evaluate("document.querySelector('.role-panel')?.scrollIntoView()"); pg.wait_for_timeout(600)
    pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r31-{name}-role.png")
    c["_role_text"]=pg.evaluate("document.querySelector('.role-panel')?.innerText.slice(0,120)")
    c["_errors"]=errors; out[name]=c; ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
