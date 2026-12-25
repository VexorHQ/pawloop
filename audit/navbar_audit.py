import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8791","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8791/"
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),("dark",{"width":1440,"height":900},True),("small320",{"width":320,"height":700},False)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(700)
    pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(900)
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(900)
    c={}
    c["overflow"]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
    c["rail_labels"]=pg.evaluate("[...document.querySelectorAll('#rail .nav-tx')].map(e=>e.innerText)")
    c["rail_groups"]=pg.evaluate("[...document.querySelectorAll('.grp-label')].map(e=>e.innerText)")
    c["tab_labels"]=pg.evaluate("[...document.querySelectorAll('#tabbar .nav-tx')].map(e=>e.innerText)")
    c["rail_visible"]=pg.evaluate("getComputedStyle(document.querySelector('#rail')).display!=='none'")
    c["tabbar_visible"]=pg.evaluate("getComputedStyle(document.querySelector('#tabbar')).display!=='none'")
    c["labels_visible"]=pg.evaluate("""[...document.querySelectorAll('#rail .nav-tx,#tabbar .nav-tx')]
      .filter(e=>e.offsetParent!==null).every(e=>e.getBoundingClientRect().height>0&&e.innerText.trim().length>0)""")
    # indicator aligns with active button (desktop rail / mobile dock)
    c["indicator"]=pg.evaluate("""(()=>{const nav=document.querySelector('#rail').offsetParent?document.querySelector('#rail'):document.querySelector('#tabbar');
      const ind=nav.querySelector('.nav-indicator'),act=nav.querySelector('.nav-btn.active');
      if(!ind||!act)return null;const a=act.getBoundingClientRect(),n=nav.getBoundingClientRect();
      const m=new DOMMatrix(getComputedStyle(ind).transform);
      return {dx:Math.round(m.e-(a.left-n.left)),dy:Math.round(m.f-(a.top-n.top)),
              w:Math.round(ind.getBoundingClientRect().width-a.width),on:ind.classList.contains('on')}})()""")
    c["draw_anim"]=pg.evaluate("""(()=>{const s=document.querySelector('#rail .nav-btn.active svg path,#tabbar .nav-btn.active svg path');
      return s?getComputedStyle(s).animationName:null})()""")
    # click through nav: foster (rail) or add-center (dock)
    target="#rail [data-go='foster']" if c["rail_visible"] else "#tabbar [data-go='add']"
    pg.click(target); pg.wait_for_timeout(700)
    c["after_click_screen"]=pg.evaluate("screen")
    c["after_click_active"]=pg.evaluate("document.querySelector('#rail .nav-btn.active,#tabbar .nav-btn.active')?.dataset.go")
    pg.screenshot(path=f"audit/navbar-{name}-clicked.png")
    pg.evaluate("screen='today';render();window.scrollTo(0,0)"); pg.wait_for_timeout(900)
    pg.screenshot(path=f"audit/navbar-{name}-today.png")
    # content not covered: scroll to bottom, footer text must clear the dock
    pg.evaluate("window.scrollTo(0,document.body.scrollHeight)"); pg.wait_for_timeout(600)
    c["foot_clear"]=pg.evaluate("""(()=>{const el=document.querySelector('#foot');
      const r=document.createRange();r.selectNodeContents(el);const f=r.getBoundingClientRect();
      const t=document.querySelector('#tabbar');const tb=getComputedStyle(t).display==='none'?innerHeight:t.getBoundingClientRect().top;
      return {text_bottom:Math.round(f.bottom),dock_top:Math.round(tb),clear:f.bottom<=tb+1}})()""")
    pg.screenshot(path=f"audit/navbar-{name}-bottom.png")
    out[name]={"checks":c,"errors":errors}
    ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
