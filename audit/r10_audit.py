import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8769","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1.2); BASE="http://127.0.0.1:8769/"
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
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="networkidle")
    pg.wait_for_timeout(700)
    ov={}
    for s in SCREENS:
      pg.evaluate(f"screen='{s}';render()"); pg.wait_for_timeout(250)
      ov[s]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
      if s in ("today","evidence","ledger") or name in ("mobile","dark"):
        pg.screenshot(path=f"audit/r10-{name}-{s}.png")
    checks={}
    if name=="desktop":
      pg.evaluate("screen='today';render()"); pg.wait_for_timeout(400)
      checks=pg.evaluate("""()=>({kpi:document.querySelectorAll('.impact-ribbon .kpi').length,
        allocRows:document.querySelectorAll('.alloc-row').length,
        allocText:document.querySelector('.alloc')?.innerText.slice(0,200),
        cssSheets:[...document.styleSheets].length})""")
      # slider interaction
      pg.evaluate("const r=document.querySelector('#allocRange');r.value=600;r.dispatchEvent(new Event('input',{bubbles:true}))")
      pg.wait_for_timeout(400)
      checks['afterSlider']=pg.evaluate("document.querySelector('.alloc')?.innerText.slice(0,160)")
      pg.screenshot(path="audit/r10-desktop-allocator.png",full_page=True)
      # commit plan
      pg.click("#allocCommit"); pg.wait_for_timeout(500)
      checks['ledgerTop']=pg.evaluate("S.ledger[0].label+' | '+S.ledger[0].amount")
      checks['toast']=pg.evaluate("document.querySelector('#toast').textContent")
    out[name]={"overflow":ov,"errors":errors,"checks":checks}
    ctx.close()
  b.close()
finally:
  srv.terminate()
print(json.dumps(out,indent=1))
