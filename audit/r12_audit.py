import subprocess,time,sys,json,datetime
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8772","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1.2); BASE="http://127.0.0.1:8772/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","add","more"]
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("tablet",{"width":1024,"height":768},False),("mobile",{"width":390,"height":844},False),("small320",{"width":320,"height":640},False),("dark",{"width":1440,"height":900},True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="networkidle")
    pg.evaluate("localStorage.removeItem('pawloop')"); pg.reload(wait_until="networkidle")
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="networkidle")
    pg.wait_for_timeout(700)
    ov={}
    for s in SCREENS:
      pg.evaluate(f"screen='{s}';render()"); pg.wait_for_timeout(650)
      ov[s]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
      if name in ("desktop","mobile","dark") or s in ("today","foster","evidence"):
        pg.screenshot(path=f"audit/r12-{name}-{s}.png")
    checks={}
    if name=="desktop":
      pg.evaluate("screen='today';render()"); pg.wait_for_timeout(500)
      checks=pg.evaluate("""()=>({
        today:todayISO(), fmtToday:fmtDate(todayISO()),
        dues:S.animals.map(a=>a.name+' due '+a.fosterDue+' ('+fosterSignal(a).days+'d, score '+fosterSignal(a).score+')'),
        siti:fosterSignal(S.animals.find(a=>a.name==='Siti')),
        calCells:document.querySelectorAll('.cal-cell').length,
        calChips:[...document.querySelectorAll('.cal-chip')].map(e=>e.innerText.trim()),
        strip:document.querySelector('#strip').innerText,
        calHead:document.querySelector('.deadline-cal').innerText.slice(0,500)})""")
      pg.screenshot(path="audit/r12-desktop-calendar.png",full_page=True)
      # calendar chip click -> foster screen, animal selected
      pg.click(".cal-chip"); pg.wait_for_timeout(450)
      checks['afterCalClick']=pg.evaluate("screen+' | '+sel().name+' | '+document.querySelector('.dl-timeline')?.children.length+' timeline rows'")
      pg.screenshot(path="audit/r12-desktop-foster-timeline.png",full_page=True)
      # extend +7 recorded
      before=pg.evaluate("sel().fosterDue")
      pg.click("[data-due-extend]"); pg.wait_for_timeout(450)
      checks['extend']={'before':before,'after':pg.evaluate("sel().fosterDue"),
        'ledger':pg.evaluate("S.ledger[0].label+' | '+S.ledger[0].evidence"),
        'toast':pg.evaluate("document.querySelector('#toast').textContent")}
      # set overdue date -> pinned overdue, score 100
      past=(datetime.date.today()-datetime.timedelta(days=2)).isoformat()
      pg.fill("#dueDate",past); pg.click("[data-due-set]"); pg.wait_for_timeout(450)
      checks['overdue']=pg.evaluate("fosterSignal(sel())")
      pg.evaluate("screen='today';render()"); pg.wait_for_timeout(450)
      checks['overdueUI']=pg.evaluate("({note:document.querySelector('.overdue-note')?.innerText,strip:document.querySelector('#strip').innerText})")
      pg.screenshot(path="audit/r12-desktop-overdue.png",full_page=True)
      # migration: old fosterBy static days -> real date
      pg.evaluate("""()=>{const raw=JSON.parse(localStorage.getItem('pawloop'));
        raw.animals.forEach(a=>{delete a.fosterDue;a.fosterBy=4});
        localStorage.setItem('pawloop',JSON.stringify(raw))}""")
      pg.reload(wait_until="networkidle"); pg.wait_for_timeout(600)
      checks['migration']=pg.evaluate("S.animals.slice(0,3).map(a=>a.name+' '+a.fosterDue+' '+fosterSignal(a).days+'d')")
      # add form real date
      pg.evaluate("screen='add';render()"); pg.wait_for_timeout(350)
      checks['addDate']=pg.evaluate("({val:document.querySelector('#fFosterDue').value,min:document.querySelector('#fFosterDue').min,type:document.querySelector('#fFosterDue').type,preview:document.querySelector('#addPreview').innerText})")
      pg.fill("#fName","Teh"); pg.wait_for_timeout(250)
      pg.click("#addForm button[type=submit]"); pg.wait_for_timeout(500)
      checks['added']=pg.evaluate("(()=>{const a=S.animals.find(x=>x.name==='Teh');return a?a.name+' due '+a.fosterDue+' '+fosterSignal(a).label:'MISSING'})()")
      checks['toast2']=pg.evaluate("document.querySelector('#toast').textContent")
    out[name]={"overflow":ov,"errors":errors,"checks":checks}
    ctx.close()
  b.close()
finally:
  srv.terminate()
print(json.dumps(out,indent=1,default=str))
bad=[(n,s,v) for n,d in out.items() for s,v in d["overflow"].items() if v>0]
errs=[(n,e) for n,d in out.items() for e in d["errors"]]
print("OVERFLOW_BAD",bad); print("ERRORS",errs)
