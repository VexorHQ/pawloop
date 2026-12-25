import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8781","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1.2); BASE="http://127.0.0.1:8781/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","add","more"]
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark,reduced in [("desktop",{"width":1440,"height":900},False,False),
                               ("mobile",{"width":390,"height":844},False,False),
                               ("dark",{"width":1440,"height":900},True,False),
                               ("reduced",{"width":390,"height":844},False,True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light",
                      reduced_motion="reduce" if reduced else "no-preference")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="networkidle")
    pg.evaluate("localStorage.removeItem('pawloop')"); pg.reload(wait_until="networkidle")
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="networkidle")
    pg.wait_for_timeout(900)
    ov={}
    for s in SCREENS:
      pg.evaluate(f"screen='{s}';render()"); pg.wait_for_timeout(420)
      ov[s]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
    pg.evaluate("screen='today';render()"); pg.wait_for_timeout(800)
    checks=pg.evaluate("""()=>{
      const cs=s=>{const e=document.querySelector(s);if(!e)return null;const c=getComputedStyle(e);
        return {bg:c.backgroundImage.slice(0,90),blur:c.backdropFilter,shadow:c.boxShadow.slice(0,70),color:c.color}};
      const lum=rgb=>{const v=rgb.match(/[\\d.]+/g).slice(0,3).map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});
        return .2126*v[0]+.7152*v[1]+.0722*v[2]};
      const ratio=(a,b)=>{const x=lum(a),y=lum(b);return +(((Math.max(x,y)+.05)/(Math.min(x,y)+.05))).toFixed(2)};
      const root=getComputedStyle(document.documentElement);
      const ink=root.getPropertyValue('--ink').trim(), muted=root.getPropertyValue('--muted').trim();
      const hex=h=>{h=h.replace('#','');return `rgb(${parseInt(h.slice(0,2),16)},${parseInt(h.slice(2,4),16)},${parseInt(h.slice(4,6),16)})`};
      // worst-case glass composites: light white .62 over lilac bg; dark plum .68 over near-black bg
      const dark=document.documentElement.dataset.theme==='dark';
      const glassBg=dark?'rgb(38,25,58)':'rgb(248,245,252)';
      return {headbar:cs('#headbar'),strip:cs('#strip'),kpi:cs('.impact-ribbon .kpi'),
        aside:cs('aside.panel'),rail:cs('#rail'),tabbar:cs('#tabbar'),
        sheen:(()=>{const k=document.querySelector('.impact-ribbon .kpi');return k?getComputedStyle(k,'::after').animationName:null})(),
        contrastInkOnGlass:ratio(hex(ink),glassBg),contrastMutedOnGlass:ratio(hex(muted),glassBg),
        glassCss:[...document.styleSheets].some(s=>(s.href||'').includes('glass.css'))}}""")
    pg.screenshot(path=f"audit/glass-{name}-today.png")
    out[name]={"overflow":ov,"errors":errors,"checks":checks}
    ctx.close()
  b.close()
finally:
  srv.terminate()
print(json.dumps(out,indent=1))
bad=[(n,s,v) for n,d in out.items() for s,v in d["overflow"].items() if v>0]
errs=[(n,e) for n,d in out.items() for e in d["errors"]]
print("OVERFLOW_BAD",bad)
print("ERRORS",errs)
