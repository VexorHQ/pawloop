import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8794","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(); ctx=b.new_context(viewport={"width":1440,"height":900},accept_downloads=True)
  pg=ctx.new_page(); errs=[]
  pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
  pg.on("pageerror",lambda e: errs.append(str(e)))
  pg.goto("http://127.0.0.1:8794/",wait_until="domcontentloaded"); pg.wait_for_timeout(600)
  pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(900)
  pg.evaluate("location.hash='#/passport'"); pg.wait_for_timeout(500)
  print("poster btn", pg.evaluate("!!document.querySelector('#posterBtn')"))
  try:
    with pg.expect_download(timeout=6000) as d:
        pg.click("#posterBtn")
    print("download", d.value.suggested_filename)
  except Exception as e: print("poster FAIL", str(e)[:120])
  print("errors",errs)
  pg.evaluate("location.hash='#/add'"); pg.wait_for_timeout(500)
  print("add heading", pg.evaluate("document.querySelector('#main h2')?.innerText"))
  print("inputs", pg.evaluate("[...document.querySelectorAll('#main input')].map(e=>e.id||e.name||e.type)"))
  print("buttons", pg.evaluate("[...document.querySelectorAll('#main button')].map(e=>e.id+'|'+e.innerText.slice(0,40))"))
  ctx2=b.new_context(viewport={"width":390,"height":844})
  m=ctx2.new_page(); m.goto("http://127.0.0.1:8794/",wait_until="domcontentloaded"); m.wait_for_timeout(900)
  for i in range(5):
    tabs=m.query_selector_all("#tabbar .nav-btn"); tabs[i].click(); m.wait_for_timeout(400)
    print("tab",i,m.evaluate("location.hash"),"overflow",m.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth"))
  print("wide", m.evaluate("[...document.querySelectorAll('#main *')].map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.right),e.tagName,e.className&&String(e.className).slice(0,40),e.innerText&&e.innerText.slice(0,40)]}).filter(x=>x[0]>391).slice(0,10)"))
  b.close()
finally: srv.terminate()
