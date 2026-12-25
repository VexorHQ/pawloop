import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8798","--bind","127.0.0.1"],cwd="/tmp/pawloop-queue",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8798/"
R={}
def check(n,c,x=""): R[n]=("PASS" if c else "FAIL")+(" "+str(x) if x else "")
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),("dark",{"width":390,"height":844},True),("small320",{"width":320,"height":700},False)]:
    ctx=b.new_context(viewport=vp); pg=ctx.new_page(); errs=[]
    pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(400)
    pg.evaluate("localStorage.clear()"+(";localStorage.setItem('pawloop-theme','dark')" if dark else ""))
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(1000)
    snap=lambda: pg.evaluate("""()=>{const rows=[...document.querySelectorAll('.col-queue .qrow')];
      return {ids:rows.map(r=>r.dataset.sel),sel:rows.filter(r=>r.classList.contains('sel')).map(r=>r.dataset.sel),
      scores:rows.map(r=>r.querySelector('.qscore')?.textContent.trim()),
      anim:rows.map(r=>getComputedStyle(r).animationName),
      hero:document.querySelector('.hero-name')?.textContent,
      action:document.querySelector('.col-subject')?.nextElementSibling?.querySelector('h2')?.textContent||'',
      hash:location.hash,overflow:document.documentElement.scrollWidth-innerWidth,
      subjTop:Math.round(document.querySelector('.col-subject').getBoundingClientRect().top),
      focusSel:document.activeElement?.dataset?.sel||''}}""")
    s0=snap(); check(f"{name}:initial",len(s0["ids"])==8 and len(s0["sel"])==1,s0["ids"])
    check(f"{name}:scores-exact",all(x and x.isdigit() for x in s0["scores"]),s0["scores"])
    check(f"{name}:no-row-anim",all(a=="none" for a in s0["anim"]),set(s0["anim"]))
    # rapid clicks 60ms apart: scores must never go negative/wrong, sel+hero+hash must match clicked
    ok=True; detail=""
    for i in range(len(s0["ids"])):
        pg.evaluate(f"document.querySelectorAll('.col-queue .qrow')[{i}].click()"); pg.wait_for_timeout(60)
        s=snap()
        if s["sel"]!=[s0["ids"][i]] or s["hash"]!=f"#/today/{s0['ids'][i]}" or not all(x.isdigit() for x in s["scores"]):
            ok=False; detail=f"i={i} {s}"; break
    check(f"{name}:rapid-clicks",ok,detail)
    pg.wait_for_timeout(900); s=snap()
    check(f"{name}:order-stable",s["ids"]==s0["ids"],s["ids"])
    check(f"{name}:overflow",s["overflow"]==0,s["overflow"])
    # real click first row from top
    pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(250)
    pg.query_selector_all(".col-queue .qrow")[0].click(); pg.wait_for_timeout(700); s=snap()
    check(f"{name}:real-click-hero",s["sel"]==[s0["ids"][0]] and s["hero"] in s["action"],f"{s['hero']} / {s['action']}")
    if vp["width"]>860: check(f"{name}:focus-kept",s["focusSel"]==s0["ids"][0],s["focusSel"])
    else: check(f"{name}:subject-visible",s["subjTop"]<vp["height"],s["subjTop"])
    # fund keeps subject consistent
    fb=pg.query_selector("[data-fund]:not([disabled])")
    if fb: fb.click(); pg.wait_for_timeout(800)
    s=snap(); check(f"{name}:after-fund",len(s["sel"])==1 and s["hero"] in s["action"],f"{s['sel']} {s['hero']}")
    check(f"{name}:errors",not errs,errs[:2])
    pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(300)
    pg.screenshot(path=f"/tmp/pawloop-queue/audit/queue-{name}.png")
    ctx.close()
  b.close()
finally: srv.terminate()
print(json.dumps(R,indent=1))
print("FAILURES:",[k for k,v in R.items() if v.startswith("FAIL")])
