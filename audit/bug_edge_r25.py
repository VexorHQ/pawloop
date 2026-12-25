import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8794","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8794/"
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(); ctx=b.new_context(viewport={"width":1440,"height":900})
  pg=ctx.new_page(); errors=[]
  pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
  pg.on("pageerror",lambda e: errors.append(str(e)))
  pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(700)
  pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
  ev=lambda js: pg.evaluate(js)
  # rapid nav: 15 screens fast, final must be today content
  ev("['triage','foster','colony','care','donor','quest','passport','ledger','evidence','lab','sprint','campaign','add','more','today'].forEach(s=>{screen=s;render()})")
  pg.wait_for_timeout(1200)
  out["rapid_nav_final"]=[ev("screen"),ev("document.querySelector('#screen h2')?.innerText||''"),ev("document.querySelector('#screen').innerText.includes('Dispatch queue')")]
  out["inert_today"]=ev("[...document.querySelectorAll('#screen button')].filter(b=>!b.disabled&&!b.onclick).map(b=>b.innerText.trim().slice(0,40))")
  out["donor_max"]=ev("Math.max(...donorMatches().map(m=>m.score))")
  # keyboard shortcut while typing in input must not navigate
  ev("screen='add';render()"); pg.wait_for_timeout(600)
  pg.fill("#fName","Teh2"); pg.keyboard.press("3"); pg.wait_for_timeout(400)
  out["typing_shortcut"]=[ev("screen"),ev("document.querySelector('#fName')?.value")]
  # duplicate name submit
  pg.fill("#fName","Rocky"); pg.click("#addForm button[type=submit]"); pg.wait_for_timeout(500)
  out["dup_error"]=ev("document.querySelector('#addErr')?.innerText")
  # valid add
  pg.fill("#fName","Teh"); pg.click("#addForm button[type=submit]"); pg.wait_for_timeout(700)
  out["added"]=[ev("S.animals.length"),ev("screen"),ev("selected")]
  # csv bad + good
  ev("screen='add';render()"); pg.wait_for_timeout(600)
  pg.fill("#csvText","name,species,age,size,wait,photos,desc\nBad,row,here\nKopi2,dog,2,medium,10,2,30\nRocky,cat,3,small,5,1,10")
  pg.click("#csvBtn"); pg.wait_for_timeout(600)
  out["csv_out"]=ev("document.querySelector('#csvOut').innerText")
  # quest two-step + pool
  ev("screen='quest';render()"); pg.wait_for_timeout(600)
  pool0=ev("S.pool")
  pg.click("[data-quest-start]"); pg.wait_for_timeout(500)
  pg.click("[data-quest-confirm]"); pg.wait_for_timeout(500)
  out["quest_pool"]=[pool0,ev("S.pool")]
  # bot burst once
  pg.click("#botBtn"); pg.wait_for_timeout(500)
  out["bot"]=[ev("S.botTested"),ev("S.trust"),ev("S.pool")]
  # voucher
  ev("screen='colony';render()"); pg.wait_for_timeout(600)
  v0=ev("[S.pool,S.colonies[0].unster]")
  pg.click("[data-voucher]"); pg.wait_for_timeout(600)
  out["voucher"]=[v0,ev("[S.pool,S.colonies[0].unster]")]
  # foster accept
  ev("screen='foster';render()"); pg.wait_for_timeout(600)
  acc=pg.query_selector("[data-foster-accept]")
  if acc: acc.click(); pg.wait_for_timeout(600)
  out["foster_decisions"]=ev("S.fosterDecisions")
  # passport double pay guard
  ev("screen='passport';render()"); pg.wait_for_timeout(600)
  pool1=ev("S.pool"); pg.click("#passportBtn"); pg.wait_for_timeout(600)
  out["passport_pool"]=[pool1,ev("S.pool"),ev("document.querySelector('#passportBtn')?.disabled")]
  # sprint toggle + commit
  ev("screen='sprint';render()"); pg.wait_for_timeout(700)
  led0=ev("S.ledger.length")
  tg=pg.query_selector("[data-sprint-toggle]")
  if tg: tg.click(); pg.wait_for_timeout(600)
  out["sprint_ledger"]=[led0,ev("S.ledger.length")]
  # lab apply no-change then change
  ev("screen='lab';render()"); pg.wait_for_timeout(700)
  pg.click("#labApply"); pg.wait_for_timeout(500)
  out["lab_nochange_toast"]=ev("document.querySelector('#toast').innerText")
  # all funded + pool empty states
  ev("S.animals.forEach(a=>a.raised=a.target);S.pool=0;save();screen='today';render()"); pg.wait_for_timeout(700)
  out["all_funded_text"]=ev("document.querySelector('#screen').innerText.includes('Fully funded')")
  out["all_funded_overflow"]=ev("document.documentElement.scrollWidth-document.documentElement.clientWidth")
  ev("screen='care';render()"); pg.wait_for_timeout(600)
  out["care_empty_pool"]=ev("document.querySelector('#screen').innerText.slice(0,200)")
  # reset two-click
  ev("screen='add';render()"); pg.wait_for_timeout(600)
  pg.click("#resetBtn"); pg.wait_for_timeout(400)
  out["reset_armed"]=ev("document.querySelector('#resetBtn').innerText")
  pg.click("#resetBtn"); pg.wait_for_timeout(700)
  out["after_reset"]=[ev("S.animals.length"),ev("S.pool")]
  out["errors"]=errors
  pg.evaluate("screen='today';render()"); pg.wait_for_timeout(800)
  pg.screenshot(path="/home/hatch/workspace/pawloop/audit/bug-desktop-today.png")
  ctx.close()
  # mobile + dark fresh screenshots today
  for name,vp,dark in [("mobile",{"width":390,"height":844},False),("dark",{"width":1440,"height":900},True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(700)
    pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(900)
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(900)
    pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/bug-{name}-today.png")
    ctx.close()
  b.close()
finally: srv.terminate()
print(json.dumps(out,indent=1))
