import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8797","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8797/"
MEASURE="""()=>{const panel=document.querySelector('.panel:has(>.queue>.qrow[data-go])');
 const tiles=[...document.querySelectorAll('.qrow[data-go]')];
 const cs=panel?getComputedStyle(panel):null;
 return {panel_border:cs?cs.borderTopWidth:null,panel_bg:cs?cs.backgroundColor:null,
  tiles:tiles.length,
  tile_w:tiles.map(t=>Math.round(t.getBoundingClientRect().width)),
  tile_h:tiles.map(t=>Math.round(t.getBoundingClientRect().height)),
  labels:tiles.map(t=>t.innerText.trim()),
  overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
  undefined:/undefined|NaN/.test(document.querySelector('#screen').innerText)};}"""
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
    pg.evaluate("location.hash='#/more'"); pg.wait_for_timeout(900)
    m=pg.evaluate(MEASURE); m["errors"]=errors; out[name]=m
    pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/more36-{name}.png",full_page=True)
    # klik nyata satu modul -> harus pindah layar
    pg.click('.qrow[data-go="ledger"]'); pg.wait_for_timeout(700)
    out[name]["click_ledger_hash"]=pg.evaluate("location.hash")
    ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
