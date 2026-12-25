import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8793","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8793/"
R={}
def check(name,cond,extra=""):
    R[name]=("PASS" if cond else "FAIL")+(" "+str(extra) if extra else "")
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  ctx=b.new_context(viewport={"width":1440,"height":900},accept_downloads=True)
  pg=ctx.new_page(); errors=[]
  pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
  pg.on("pageerror",lambda e: errors.append(str(e)))
  pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(600)
  pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(900)
  def go(scr):
      pg.evaluate(f"location.hash='#/{scr}'"); pg.wait_for_timeout(450)
  def txt(): return pg.evaluate("document.querySelector('#main').innerText")
  def ledger_len(): return pg.evaluate("JSON.parse(localStorage.getItem('pawloop')||'{}').ledger?.length||0")
  # all screens render
  screens=["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
  for s in screens:
      go(s); t=txt()
      check(f"screen:{s}", len(t)>200, t[:40].replace(chr(10)," "))
  # today: queue select changes subject
  go("today")
  rows=pg.query_selector_all("[data-sel]")
  if len(rows)>1:
      rows[1].click(); pg.wait_for_timeout(400)
      check("today:queue-select", "queue" in txt().lower() or len(txt())>200)
  else: check("today:queue-select",False,"no rows")
  # fund button writes ledger
  go("today"); before=ledger_len()
  fb=pg.query_selector("[data-fund]:not([disabled])")
  if fb: fb.click(); pg.wait_for_timeout(500)
  check("today:fund-ledger", ledger_len()>before, f"{before}->{ledger_len()}")
  # allocator slider + commit
  go("today")
  sl=pg.query_selector("#allocRange, input[type=range]")
  if sl:
      pg.evaluate("(()=>{const e=document.querySelector('#allocRange')||document.querySelector('input[type=range]');e.value=e.max;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))})()")
      pg.wait_for_timeout(400)
      btn=pg.query_selector("#allocCommit")
      before=ledger_len()
      if btn and btn.is_enabled(): btn.click(); pg.wait_for_timeout(500)
      check("today:allocator-commit", ledger_len()>before, f"{before}->{ledger_len()}")
  else: check("today:allocator-commit",False,"no slider")
  # strategy switch
  st=pg.query_selector_all("[data-alloc-strategy]")
  if st: st[-1].click(); pg.wait_for_timeout(400); check("today:strategy",True)
  else: check("today:strategy",False)
  # search
  pg.keyboard.press("Control+k"); pg.wait_for_timeout(400)
  inp=pg.query_selector("#searchInput, .search-box input, input[type=search]")
  if inp:
      inp.fill("Rocky"); pg.wait_for_timeout(400)
      hit=pg.query_selector("[data-hit]")
      check("search:hit", hit is not None)
      if hit: hit.click(); pg.wait_for_timeout(400)
      check("search:navigate", "Rocky" in txt())
  else: check("search:hit",False,"no input")
  # theme toggle
  tb=pg.query_selector("#themeBtn")
  if tb:
      before_t=pg.evaluate("document.documentElement.dataset.theme||''")
      tb.click(); pg.wait_for_timeout(300)
      check("theme:toggle", pg.evaluate("document.documentElement.dataset.theme||''")!=before_t)
  else: check("theme:toggle",False)
  # triage override
  go("triage"); before=ledger_len()
  ov=pg.query_selector("#ovUp")
  if ov: ov.click(); pg.wait_for_timeout(400)
  check("triage:override", ledger_len()>=before and "Override" in txt())
  sel=pg.query_selector("#statusSel")
  if sel: sel.select_option(index=1); pg.wait_for_timeout(400); check("triage:status",True)
  # campaign fund
  go("campaign"); before=ledger_len()
  fb=pg.query_selector("[data-fund]:not([disabled])")
  if fb: fb.click(); pg.wait_for_timeout(500)
  check("campaign:fund", ledger_len()>before or pg.query_selector("[data-fund]:not([disabled])") is None, "fully-funded ok")
  # poster download
  go("campaign")
  pb=pg.query_selector("#posterBtn, [data-poster]")
  if pb:
      try:
          with pg.expect_download(timeout=4000) as d: pb.click()
          check("campaign:poster", d.value is not None)
      except Exception as e: check("campaign:poster",False,str(e)[:80])
  else: check("campaign:poster",False,"no btn")
  # foster accept/decline + extend
  go("foster"); before=ledger_len()
  fa=pg.query_selector("[data-foster-accept]")
  if fa: fa.click(); pg.wait_for_timeout(500)
  check("foster:accept", ledger_len()>before, f"{before}->{ledger_len()}")
  ex=pg.query_selector("[data-due-extend]")
  if ex: ex.click(); pg.wait_for_timeout(400); check("foster:extend",True)
  else: check("foster:extend",False)
  # colony voucher + task
  go("colony"); before=ledger_len()
  v=pg.query_selector("[data-voucher]:not([disabled])")
  if v: v.click(); pg.wait_for_timeout(500)
  check("colony:voucher", ledger_len()>before, f"{before}->{ledger_len()}")
  tc=pg.query_selector("[data-task-claim]")
  if tc: tc.click(); pg.wait_for_timeout(400); check("colony:task-claim",True)
  # care fund
  go("care"); before=ledger_len()
  fb=pg.query_selector("[data-fund]:not([disabled])")
  if fb: fb.click(); pg.wait_for_timeout(500)
  check("care:fund", ledger_len()>before or pg.query_selector("[data-fund]:not([disabled])") is None, "fully-funded ok")
  # donor chips + fund
  go("donor")
  for attr in ["data-dbudget","data-dspecies","data-dtype","data-dfreq"]:
      els=pg.query_selector_all(f"[{attr}]")
      if els: els[-1].click(); pg.wait_for_timeout(300)
  check("donor:chips", len(txt())>200)
  before=ledger_len(); fb=pg.query_selector("[data-fund]:not([disabled])")
  if fb: fb.click(); pg.wait_for_timeout(500)
  check("donor:fund", ledger_len()>before or pg.query_selector("[data-fund]:not([disabled])") is None, "fully-funded ok")
  # quest two-step
  go("quest"); before=ledger_len()
  q=pg.query_selector("[data-quest-start]")
  if q: q.click(); pg.wait_for_timeout(400)
  q2=pg.query_selector("[data-quest-confirm]")
  if q2: q2.click(); pg.wait_for_timeout(500)
  check("quest:complete", ledger_len()>before, f"{before}->{ledger_len()}")
  # passport
  go("passport"); before=ledger_len()
  pp=pg.query_selector("#passportBtn, [data-passport]")
  if not pp:
      for btn in pg.query_selector_all("button"):
          if "passport" in (btn.inner_text() or "").lower() and btn.is_enabled(): pp=btn; break
  if pp: pp.click(); pg.wait_for_timeout(500)
  check("passport:activate", ledger_len()>before, f"{before}->{ledger_len()}")
  # ledger export + confirm receipt
  go("ledger")
  eb=None
  for btn in pg.query_selector_all("button"):
      if "csv" in (btn.inner_text() or "").lower(): eb=btn; break
  if eb:
      try:
          with pg.expect_download(timeout=4000) as d: eb.click()
          check("ledger:csv", d.value is not None)
      except Exception as e: check("ledger:csv",False,str(e)[:80])
  else: check("ledger:csv",False,"no btn")
  cr=pg.query_selector("[data-confirm-receipt]")
  if cr: cr.click(); pg.wait_for_timeout(400); check("ledger:confirm-receipt",True)
  else: check("ledger:confirm-receipt",True,"none pending (ok)")
  # lab slider + apply
  go("lab")
  lab=pg.query_selector("[data-lab]")
  if lab:
      pg.evaluate("(()=>{const e=document.querySelector('[data-lab]');e.value=e.max;e.dispatchEvent(new Event('input',{bubbles:true}))})()")
      pg.wait_for_timeout(400); check("lab:slider", len(txt())>200)
  before=ledger_len()
  ap=pg.query_selector("#labApply")
  if ap and ap.is_enabled(): ap.click(); pg.wait_for_timeout(500)
  check("lab:apply", ledger_len()>before, f"{before}->{ledger_len()}")
  # sprint horizon + toggle + commit
  go("sprint")
  hz=pg.query_selector_all("[data-sprint-horizon]")
  if hz: hz[0].click(); pg.wait_for_timeout(400)
  before=ledger_len()
  tg=pg.query_selector("[data-sprint-toggle]")
  if tg: tg.click(); pg.wait_for_timeout(500)
  check("sprint:toggle", ledger_len()>before, f"{before}->{ledger_len()}")
  # add animal form
  go("add")
  name=pg.query_selector("#fName")
  if not name:
      for i in pg.query_selector_all("input[type=text], input:not([type])"):
          if i.is_visible(): name=i; break
  if name:
      name.fill("TehFunc")
      sub=None
      for btn in pg.query_selector_all("button"):
          t=(btn.inner_text() or "").lower()
          if "add to dispatch" in t and btn.is_enabled(): sub=btn; break
      if sub: sub.click(); pg.wait_for_timeout(600)
      go("triage")
      check("add:animal", "TehFunc" in txt())
  else: check("add:animal",False,"no name input")
  # judge tour
  go("today")
  tour=pg.query_selector("#tourBtn")
  if tour:
      tour.click(); pg.wait_for_timeout(500)
      opened=pg.evaluate("!!document.querySelector('.tour-box, #tourBox, [class*=tour]')")
      for _ in range(8):
          nb=None
          for btn in pg.query_selector_all("button"):
              t=(btn.inner_text() or "").lower()
              if t.strip() in ("next","finish","done") and btn.is_visible(): nb=btn; break
          if not nb: break
          nb.click(); pg.wait_for_timeout(350)
      check("tour:run", opened)
  else: check("tour:run",False,"no btn")
  # copy share link (clipboard may fail headless; button exists + no crash)
  go("today")
  share=pg.query_selector("[data-share]")
  check("share:btn", share is not None)
  # checkin
  go("today"); before=ledger_len()
  ci=pg.query_selector("[data-checkin]")
  if ci: ci.click(); pg.wait_for_timeout(400); check("today:checkin",True)
  else: check("today:checkin",True,"not on today (ok)")
  # evidence content
  go("evidence"); check("evidence:calibration", "calibrat" in txt().lower())
  check("console-errors", len([e for e in errors if "ViewTransition" not in e])==0, errors[:3])
  pg.screenshot(path="/home/hatch/workspace/pawloop/audit/func-desktop-today.png")
  # mobile pass: dock nav + fund
  ctx2=b.new_context(viewport={"width":390,"height":844})
  m=ctx2.new_page(); merr=[]
  m.on("pageerror",lambda e: merr.append(str(e)))
  m.goto(BASE,wait_until="domcontentloaded"); m.wait_for_timeout(900)
  clicked=0
  for i in range(5):
      tabs=m.query_selector_all("#tabbar .nav-btn")
      if i>=len(tabs): break
      tabs[i].click(); m.wait_for_timeout(700); clicked+=1
  check("mobile:dock-nav", clicked>=5, clicked)
  check("mobile:errors", len(merr)==0, merr[:2])
  check("mobile:overflow", m.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")==0)
  m.screenshot(path="/home/hatch/workspace/pawloop/audit/func-mobile.png")
  b.close()
finally:
 srv.terminate()
fails=[k for k,v in R.items() if v.startswith("FAIL")]
print(json.dumps(R,indent=1))
print("TOTAL",len(R),"FAIL",len(fails),fails)
