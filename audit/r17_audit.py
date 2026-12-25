import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8778","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8778/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("tablet",{"width":1024,"height":800},False),("mobile",{"width":390,"height":844},False),("dark",{"width":1440,"height":900},True),("small320",{"width":320,"height":700},False)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light",reduced_motion="reduce")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(700)
    pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(700)
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(700)
    ov={}
    for s in SCREENS:
      pg.evaluate(f"screen='{s}';render()"); pg.wait_for_timeout(160)
      ov[s]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
    checks={}
    pg.evaluate("screen='sprint';render()"); pg.wait_for_timeout(500)
    checks["sprint_cards"]=pg.evaluate("document.querySelectorAll('.sprint-card').length")
    checks["sprint_kpis"]=pg.evaluate("document.querySelectorAll('.sprint-kpi').length")
    checks["deck_text"]=pg.evaluate("document.querySelector('.sprint-deck h2')?.innerText")
    pg.screenshot(path=f"audit/r17-{name}-sprint.png")
    if name=="desktop":
      # horizon + budget + toggle + commit interactions
      pg.click("[data-sprint-horizon='7']"); pg.wait_for_timeout(300)
      checks["horizon7_cards"]=pg.evaluate("document.querySelectorAll('.sprint-card').length")
      pg.click("[data-sprint-horizon='30']"); pg.wait_for_timeout(300)
      before=pg.evaluate("S.ledger.length")
      pg.click("[data-sprint-toggle]"); pg.wait_for_timeout(400)
      checks["toggle_ledger_delta"]=pg.evaluate("S.ledger.length")-before
      checks["done_count"]=pg.evaluate("Object.keys(S.sprintDone).length")
      pg.click("#sprintCommit"); pg.wait_for_timeout(400)
      checks["committed"]=pg.evaluate("S.sprintCommitted")
      checks["ring"]=pg.evaluate("document.querySelector('.sprint-big-ring')?.innerText")
      pg.screenshot(path="audit/r17-desktop-sprint-done.png")
      pg.evaluate("screen='today';render()"); pg.wait_for_timeout(500)
      checks["teaser"]=pg.evaluate("document.querySelector('.sprint-teaser h2')?.innerText")
      pg.screenshot(path="audit/r17-desktop-today.png")
      # deep link sprint
      pg.goto(BASE+"#/sprint/a4",wait_until="domcontentloaded"); pg.wait_for_timeout(700)
      checks["deeplink"]=pg.evaluate("screen+'/'+selected")
    if name=="mobile":
      pg.evaluate("screen='today';render()"); pg.wait_for_timeout(500)
      pg.screenshot(path="audit/r17-mobile-today.png")
    out[name]={"overflow_max":max(ov.values()),"overflow":ov,"errors":errors,"checks":checks}
    ctx.close()
  b.close()
finally:
 srv.terminate()
print(json.dumps(out,indent=1))
