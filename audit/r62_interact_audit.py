import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
ROOT="/home/hatch/workspace/pawloop-r61"
srv=subprocess.Popen([sys.executable,"-m","http.server","8823","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8823/"
SCREENS=["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
out={}
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,w,h in [("desktop",1440,900),("mobile",390,844),("small320",320,700),("landscape",844,390),("zoom720",720,900)]:
        pg=b.new_page(viewport={"width":w,"height":h})
        errs=[]; pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
        pg.on("pageerror",lambda e:errs.append(str(e)))
        for s in SCREENS:
            pg.goto(BASE+"#/"+s); pg.wait_for_timeout(450)
            d=pg.evaluate("""()=>{
             const vw=document.documentElement.clientWidth;
             const inputs=[...document.querySelectorAll('#screen input,#screen select,#screen textarea')].filter(e=>e.offsetParent!==null||e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect();return{type:e.type||e.tagName,h:Math.round(r.height),w:Math.round(r.width),label:(e.getAttribute('aria-label')||e.name||e.id||'').slice(0,30)}});
             const btns=[...document.querySelectorAll('#screen button')].filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect();return{t:e.textContent.trim().slice(0,25),h:Math.round(r.height),w:Math.round(r.width)}}).filter(x=>x.h<32||x.w<32);
             window.scrollTo(0,document.body.scrollHeight);
             return {overflow:document.documentElement.scrollWidth-vw,inputs,smallBtns:btns.slice(0,8),scrollH:document.documentElement.scrollHeight};
            }""")
            pg.wait_for_timeout(250)
            foot=pg.evaluate("""()=>{
             const f=document.querySelector('footer'); if(!f) return null;
             const fr=f.getBoundingClientRect();
             const dock=document.querySelector('.dock,.tabbar,nav.mobile-nav'); let dockTop=null;
             document.querySelectorAll('body > *').forEach(e=>{const cs=getComputedStyle(e);const r=e.getBoundingClientRect();
               if(cs.position==='fixed'&&r.bottom>innerHeight-5&&r.height>30&&r.height<140) dockTop=Math.round(r.top);});
             return {footerBottom:Math.round(fr.bottom),footerTop:Math.round(fr.top),vh:innerHeight,dockTop,
                     footerCovered: dockTop!==null && fr.bottom>dockTop+2};
            }""")
            pg.evaluate("window.scrollTo(0,0)")
            out[f"{name}:{s}"]={**d,"foot":foot}
        out[name+":errors"]=errs[:5]
        pg.close()
    # overlays + big text + headbar, mobile & desktop
    for name,w,h in [("desktop",1440,900),("mobile",390,844)]:
        pg=b.new_page(viewport={"width":w,"height":h})
        pg.goto(BASE+"#/today"); pg.wait_for_timeout(600)
        # headbar hide on scroll down, show on up
        hb1=pg.evaluate("()=>{window.scrollTo(0,900);return 1}"); pg.wait_for_timeout(700)
        hb_down=pg.evaluate("""()=>{const hb=document.querySelector('header,.headbar,.topbar');if(!hb)return null;const r=hb.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom),cls:hb.className.toString().slice(0,60)}}""")
        pg.evaluate("window.scrollTo(0,300)"); pg.wait_for_timeout(700)
        hb_up=pg.evaluate("""()=>{const hb=document.querySelector('header,.headbar,.topbar');if(!hb)return null;const r=hb.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}}""")
        pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(400)
        pg.screenshot(path=f"audit/r62-{name}-today-top.png")
        # search overlay
        pg.keyboard.press("Control+k"); pg.wait_for_timeout(500)
        pg.screenshot(path=f"audit/r62-{name}-search.png")
        search_vis=pg.evaluate("()=>!!document.querySelector('.search-overlay,.searchbox,[role=dialog]') && [...document.querySelectorAll('.search-overlay,.searchbox,[role=dialog]')].some(e=>e.getClientRects().length)")
        pg.keyboard.press("Escape"); pg.wait_for_timeout(300)
        out[name+":headbar"]={"down":hb_down,"up":hb_up,"search":search_vis}
        pg.close()
    # big text mode if exists
    pg=b.new_page(viewport={"width":390,"height":844})
    pg.goto(BASE+"#/more"); pg.wait_for_timeout(500)
    big=pg.evaluate("""()=>{const btns=[...document.querySelectorAll('button')];const t=btns.find(x=>/big text|large text|huruf/i.test(x.textContent));if(t){t.click();return t.textContent.trim()}return null}""")
    pg.wait_for_timeout(500)
    if big:
        for s in ["today","add","donor"]:
            pg.goto(BASE+"#/"+s); pg.wait_for_timeout(500)
            ov=pg.evaluate("()=>document.documentElement.scrollWidth-document.documentElement.clientWidth")
            pg.screenshot(path=f"audit/r62-bigtext-{s}.png")
            out[f"bigtext:{s}"]=ov
    out["bigtextBtn"]=big
    pg.close()
    b.close()
srv.terminate()
# summarize flags
flags=[]
for k,v in out.items():
    if isinstance(v,dict):
        if v.get("overflow",0)>0: flags.append((k,"overflow",v["overflow"]))
        if v.get("foot") and v["foot"].get("footerCovered"): flags.append((k,"footerCovered",v["foot"]))
        hs=[i["h"] for i in v.get("inputs",[]) if i["type"] not in ("checkbox","radio","range","file")]
        if hs and max(hs)-min(hs)>14: flags.append((k,"inputHeightSpread",sorted(set(hs))))
        tiny=[i for i in v.get("inputs",[]) if i["h"]<36 and i["type"] not in ("checkbox","radio")]
        if tiny: flags.append((k,"tinyInputs",tiny))
print(json.dumps({"flags":flags,"headbar":{k:v for k,v in out.items() if "headbar" in k or "bigtext" in k or "errors" in k}},indent=1)[:6000])
json.dump(out,open("audit/r62-interact.json","w"),indent=1)
