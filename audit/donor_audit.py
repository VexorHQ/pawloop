import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8793","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8793/"
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),("dark",{"width":1440,"height":900},True),("small320",{"width":320,"height":700},False)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(600)
    pg.evaluate("localStorage.clear()"+(";localStorage.setItem('pawloop-theme','dark')" if dark else ""))
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
    pg.evaluate("location.hash='#/donor'"); pg.wait_for_timeout(1100)
    c={}
    c["screen"]=pg.evaluate("screen")
    c["overflow"]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
    c["hero"]=pg.evaluate("!!document.querySelector('.donor-hero-img')")
    c["cards"]=pg.evaluate("document.querySelectorAll('.donor-card').length")
    c["card_imgs"]=pg.evaluate("[...document.querySelectorAll('.donor-card-photo img')].every(i=>i.complete&&i.naturalWidth>0)")
    c["fund_btns"]=pg.evaluate("document.querySelectorAll('[data-fund]').length")
    c["chips"]=pg.evaluate("document.querySelectorAll('[data-dspecies],[data-dbudget],[data-dtype],[data-dfreq]').length")
    c["checkout"]=pg.evaluate("!!document.querySelector('.donor-checkout .donor-receipt img')")
    c["undefined"]=pg.evaluate("/undefined|NaN/.test(document.querySelector('#screen').innerText)")
    pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/donor-{name}.png")
    if name=="mobile":
        pg.evaluate("window.scrollTo(0,1400)"); pg.wait_for_timeout(700)
        pg.screenshot(path="/home/hatch/workspace/pawloop/audit/donor-mobile-cards.png")
        pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(400)
    # interaction: species cat chip + fund top
    pg.click("[data-dspecies='cat']"); pg.wait_for_timeout(700)
    c["after_cat_hero"]=pg.evaluate("document.querySelector('.donor-hero-text h2')?.innerText")
    before=pg.evaluate("JSON.parse(localStorage.getItem('pawloop')||'{}').ledger?.length||0")
    pg.click(".donor-hero-act [data-fund]"); pg.wait_for_timeout(700)
    c["ledger_grew"]=pg.evaluate("JSON.parse(localStorage.getItem('pawloop')||'{}').ledger?.length||0")>before
    c["overflow_after"]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
    c["errors"]=errors
    out[name]=c; ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
