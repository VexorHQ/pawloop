import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
ROOT="/home/hatch/workspace/pawloop-add"
srv=subprocess.Popen([sys.executable,"-m","http.server","8862","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); B="http://127.0.0.1:8862/"
res=[]
def check(name,cond,extra=""):
 res.append((name,bool(cond),str(extra)[:200])); print(("PASS" if cond else "FAIL"),name,extra)
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  ctx=b.new_context(viewport={"width":390,"height":844},accept_downloads=True)
  pg=ctx.new_page(); errs=[]
  pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
  pg.on("pageerror",lambda e:errs.append(str(e)))
  pg.goto(B+"#/add",wait_until="domcontentloaded"); pg.wait_for_timeout(600)
  check("parcel tidak menimpa Add (mobile)", pg.evaluate("()=>{const e=document.querySelector('.parcel3d-scene');return !e||getComputedStyle(e).display=='none'||!!e.closest('.orbit-panel')}"))
  lab=pg.evaluate("""()=>{const b=document.querySelector('#tabbar .nav-center');const t=b.querySelector('.nav-tx');
    const br=b.getBoundingClientRect(),tr=t.getBoundingClientRect(),bar=document.querySelector('#tabbar').getBoundingClientRect();
    return {txt:t.innerText,btn:[br.top,br.bottom],tx:[tr.top,tr.bottom],bar:[bar.top,bar.bottom],color:getComputedStyle(t).color,vis:getComputedStyle(t).visibility,op:getComputedStyle(t).opacity}}""")
  print("dock Add label",lab)
  check("label Add dock terlihat di dalam dock", lab["tx"][1]<=lab["bar"][1]+1 and lab["tx"][0]>=lab["bar"][0]-1, lab)
  # preview awal + ubah field
  p0=pg.inner_text("#addPreview")
  pg.fill("#fName","TehAudit"); pg.fill("#fAge","9"); pg.select_option("#fFur","long"); pg.wait_for_timeout(200)
  p1=pg.inner_text("#addPreview")
  check("preview berubah saat field diubah", p0!=p1, p1.replace("\n"," ")[:120])
  # submit kosong
  pg.fill("#fName",""); pg.click("button[type=submit]"); pg.wait_for_timeout(300)
  check("submit nama kosong ditolak tetap di Add", pg.evaluate("()=>location.hash").startswith("#/add") and pg.evaluate("()=>document.querySelector('#fName').validity.valid") is False)
  # duplikat
  pg.fill("#fName","Miso"); pg.click("button[type=submit]"); pg.wait_for_timeout(300)
  check("nama duplikat error tampil", "already exists" in pg.inner_text("#addErr"), pg.inner_text("#addErr"))
  # angka invalid lewat JS (bypass native) -> preview error / submit error
  pg.fill("#fName","TehAudit"); pg.evaluate("()=>{const e=document.querySelector('#fAge');e.value='99';e.dispatchEvent(new Event('input',{bubbles:true}))}")
  pg.wait_for_timeout(200)
  check("preview error umur 99", "Age must" in pg.inner_text("#addPreview"), pg.inner_text("#addPreview"))
  pg.fill("#fAge","3")
  # checkbox target
  cb=pg.evaluate("()=>{const e=document.querySelector('#fSter');const l=e.closest('label');const r=l.getBoundingClientRect();return {box:[e.getBoundingClientRect().width,e.getBoundingClientRect().height],label:[r.width,r.height]}}")
  print("checkbox",cb)
  check("checkbox >=20px", cb["box"][0]>=20, cb)
  pg.click("label.chip:has(#fSter)"); pg.wait_for_timeout(150)
  check("klik chip sterilised mencentang", pg.is_checked("#fSter"))
  # submit valid
  pg.click("button[type=submit]"); pg.wait_for_timeout(600)
  check("submit valid pindah Today + hewan tampil", "TehAudit" in pg.inner_text("body"), pg.evaluate("()=>location.hash"))
  # kembali Add, CSV
  pg.goto(B+"#/add",wait_until="domcontentloaded"); pg.wait_for_timeout(500)
  pg.fill("#csvText","name,species,age,size,wait,photos,desc\nCsvCat,cat,2,small,10,3,50\nBad,row,here\nCsvCat,cat,2,small,10,3,50")
  pg.click("#csvBtn"); pg.wait_for_timeout(400)
  out=pg.inner_text("#csvOut"); print("csvOut",out)
  check("CSV import 1 + error dilaporkan", "Imported 1" in out and "Row" in out, out)
  pg.click("#csvViewBtn"); pg.wait_for_timeout(500)
  check("CSV view queue tampil CsvCat", "CsvCat" in pg.inner_text("body"))
  # settings
  pg.goto(B+"#/add",wait_until="domcontentloaded"); pg.wait_for_timeout(500)
  pg.click("#largerBtn"); pg.wait_for_timeout(200)
  check("larger text on", pg.evaluate("()=>document.documentElement.classList.contains('larger')"))
  pg.click("#largerBtn")
  with pg.expect_download(timeout=5000) as dl:
   pg.click("#exportBtn")
  check("export JSON download", (dl.value.suggested_filename or "").endswith(".json"), dl.value.suggested_filename)
  pg.click("#resetBtn"); pg.wait_for_timeout(200)
  check("reset armed text", "confirm reset" in pg.inner_text("#resetBtn"))
  pg.click("#resetBtn"); pg.wait_for_timeout(600)
  check("reset seed hewan audit hilang", "TehAudit" not in pg.inner_text("body"))
  check("console error 0", len(errs)==0, errs[:3])
  # desktop parcel
  ctx2=b.new_context(viewport={"width":1440,"height":1000})
  pg2=ctx2.new_page(); pg2.goto(B+"#/add",wait_until="domcontentloaded"); pg2.wait_for_timeout(700)
  par=pg2.evaluate("""()=>{const e=document.querySelector('.parcel3d-scene');if(!e)return null;
    const r=e.getBoundingClientRect();return {disp:getComputedStyle(e).display,parent:e.parentNode.id||e.parentNode.className,
    rect:[r.left,r.top,r.right,r.bottom],inOrbit:!!e.closest('.orbit-panel')}}""")
  print("parcel desktop Add direct",par)
  check("parcel tidak menimpa Add desktop", par is None or par["disp"]=="none" or par["inOrbit"], par)
  pg2.screenshot(path=f"{ROOT}/audit/add-desktop-direct.png")
  # Today parcel tetap ada di orbit
  pg2.goto(B+"#/today",wait_until="domcontentloaded"); pg2.wait_for_timeout(900)
  par2=pg2.evaluate("()=>{const e=document.querySelector('.parcel3d-scene');return e?{disp:getComputedStyle(e).display,inOrbit:!!e.closest('.orbit-panel')}:null}")
  print("parcel Today",par2)
  check("parcel tetap di orbit Today", par2 and par2["inOrbit"] and par2["disp"]!="none", par2)
  b.close()
finally: srv.terminate()
fails=[r for r in res if not r[1]]
print(f"TOTAL {len(res)-len(fails)}/{len(res)} PASS; FAILS={fails}")
