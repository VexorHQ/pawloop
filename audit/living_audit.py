import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8779","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1.2); BASE="http://127.0.0.1:8779/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","add","more"]
out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark,reduced in [("desktop",{"width":1440,"height":900},False,False),
                               ("mobile",{"width":390,"height":844},False,False),
                               ("dark",{"width":1440,"height":900},True,False),
                               ("reduced",{"width":390,"height":844},False,True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light",
                      reduced_motion="reduce" if reduced else "no-preference")
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="networkidle")
    pg.evaluate("localStorage.removeItem('pawloop')"); pg.reload(wait_until="networkidle")
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="networkidle")
    pg.wait_for_timeout(900)
    ov={}
    for s in SCREENS:
      pg.evaluate(f"screen='{s}';render()"); pg.wait_for_timeout(500)
      ov[s]=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
    pg.evaluate("screen='today';render()"); pg.wait_for_timeout(700)
    # living layer evidence: motes, running animations, hero ken burns
    checks=pg.evaluate("""()=>{
      const anims=document.getAnimations().filter(a=>a.playState==='running');
      const names=[...new Set(anims.map(a=>a.animationName).filter(Boolean))];
      return {motes:document.querySelectorAll('#pawMotes i').length,
              motesVisible:getComputedStyle(document.querySelector('#pawMotes')||document.body).display,
              running:anims.length, names:names.slice(0,30),
              heroAnim:(()=>{const h=document.querySelector('.hero-img');return h?getComputedStyle(h).animationName:null})(),
              headFlow:(()=>{const h=document.querySelector('#headbar');return h?getComputedStyle(h,'::after').animationName:null})(),
              livingEnter:document.querySelector('#screen').classList.contains('living-enter')}}""")
    # cursor sparkle trail (desktop fine pointer)
    if name=="desktop":
      for x in range(300,900,60):
        pg.mouse.move(x,300+x//6); pg.wait_for_timeout(90)
      checks["sparks"]=pg.evaluate("document.querySelectorAll('.paw-spark').length")
      pg.wait_for_timeout(400)
    pg.screenshot(path=f"audit/living-{name}-today.png")
    out[name]={"overflow":ov,"errors":errors,"checks":checks}
    ctx.close()
  b.close()
finally:
  srv.terminate()
print(json.dumps(out,indent=1))
bad=[(n,s,v) for n,d in out.items() for s,v in d["overflow"].items() if v>0]
errs=[(n,e) for n,d in out.items() for e in d["errors"]]
print("OVERFLOW_BAD",bad)
print("ERRORS",errs)
