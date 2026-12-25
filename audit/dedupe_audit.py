import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8797","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8797/"; out={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp in [("desktop",{"width":1440,"height":900}),("mobile",{"width":390,"height":844}),("dark",{"width":390,"height":844})]:
   ctx=b.new_context(viewport=vp,accept_downloads=True); pg=ctx.new_page(); errs=[]
   pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
   pg.on("pageerror",lambda e:errs.append(str(e)))
   pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(500)
   pg.evaluate("localStorage.clear()"+(";localStorage.setItem('pawloop-theme','dark')" if name=="dark" else ""))
   pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(800)
   screens=["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
   feats={}
   for scr in screens:
    pg.evaluate(f"location.hash='#/{scr}'"); pg.wait_for_timeout(500)
    feats[scr]=pg.evaluate("""()=>{const t=document.querySelector('#screen').innerText;const q=s=>!!document.querySelector(s);
     return {len:t.length,overflow:document.documentElement.scrollWidth-innerWidth,
      queue:q('.col-queue'),subject:q('.col-subject'),action:t.includes('Fund ')&&t.includes('next step'),
      allocator:q('.alloc'),orbit:q('.orbit-panel'),calendar:q('.deadline-cal'),poster:q('#posterBtn'),
      checkin:q('[data-checkin]'),pool:[...document.querySelectorAll('h2')].some(h=>h.textContent.includes('Sponsor pool')),donorMatch:t.includes('Donor Match + Ask'),
      ledgerProof:t.includes('Latest ledger proof'),mission:t.includes('Mission control'),
      sprintTeaser:t.includes('Open Sprint Command'),impact:q('.impact-ribbon'),
      undefined:/undefined|NaN/.test(t)}}""")
    if scr in ("today","triage","campaign","foster","donor","passport") and name!="dark":
     pg.screenshot(path=f"audit/dedupe-{name}-{scr}.png")
   out[name]={"feats":feats,"errors":errs}
   ctx.close()
  b.close()
finally: srv.terminate()
# ownership assertions desktop
f=out["desktop"]["feats"]
def only(feat,owner):
 owners=[s for s,v in f.items() if v[feat]]
 assert owners==[owner],(feat,owners)
for feat,owner in [("queue","today"),("subject","today"),("allocator","today"),("orbit","today"),
 ("calendar","foster"),("poster","campaign"),("checkin","campaign"),("pool","quest"),("donorMatch","donor")]:
 only(feat,owner)
assert not any(v["ledgerProof"] or v["mission"] or v["sprintTeaser"] or v["impact"] or v["undefined"] for v in f.values())
assert all(v["overflow"]<=0 and v["len"]>100 for name in out for v in out[name]["feats"].values()), out
assert all(not out[n]["errors"] for n in out), out
print(json.dumps({n:{s:{k:v for k,v in out[n]["feats"][s].items() if v} for s in out[n]["feats"]} for n in out},indent=1))
print("DEDUPE PASS")
