import json, subprocess, time, sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8768","--bind","127.0.0.1"],
  cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1.2); BASE="http://127.0.0.1:8768/"
SCREENS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","add","more"]
results=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),
                       ("tablet",{"width":1024,"height":768},False),
                       ("mobile",{"width":390,"height":844},False),
                       ("small320",{"width":320,"height":640},False),
                       ("dark",{"width":1440,"height":900},True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light",accept_downloads=True)
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="networkidle")
    if dark:
      pg.evaluate("localStorage.setItem('pawloop-theme','dark')"); pg.reload(wait_until="networkidle")
    pg.wait_for_timeout(800)
    if name=="desktop":
      checks=pg.evaluate("""()=>{const q=document.querySelector('.qrow.sel .qmeta strong')?.textContent||'';
        const subj=document.querySelector('.col-subject h2')?.textContent||'';
        return {leap:!!window.__pawLeap,clock:!!document.querySelector('.dispatch-clock'),
          progress:!!document.querySelector('#scrollProgress'),
          subjectIsQueueTop:q.startsWith(subj),subject:subj,queueTop:q,
          thumb:(document.querySelector('.qrow img')?.src||'').includes('/thumb/')}}""")
      # keyboard shortcut -> foster (3)
      pg.keyboard.press("3"); pg.wait_for_timeout(700)
      checks["keyboardFoster"]=pg.evaluate("document.querySelector('#screen h2')?.textContent||''")
      # foster accept
      btn=pg.query_selector("[data-foster-accept]")
      checks["fosterAcceptBtn"]=bool(btn)
      if btn: btn.click(); pg.wait_for_timeout(700)
      checks["fosterAccepted"]=pg.evaluate("document.body.innerText.includes('Accepted — placement recorded')")
      # colony focus
      pg.evaluate("document.querySelector('[data-go=\"colony\"]')?.click()"); pg.wait_for_timeout(700)
      checks["regionCells"]=pg.evaluate("document.querySelectorAll('.region-cell').length")
      pg.evaluate("document.querySelector('[data-colony-focus]')?.click()"); pg.wait_for_timeout(900)
      # care receipt upload
      pg.evaluate("document.querySelector('[data-go=\"care\"]')?.click()"); pg.wait_for_timeout(700)
      inp=pg.query_selector("[data-receipt-for]")
      checks["receiptInput"]=bool(inp)
      if inp:
        inp.set_input_files(files=[{"name":"receipt.png","mimeType":"image/png",
          "buffer":bytes.fromhex("89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c6360000000020001e221bc330000000049454e44ae426082")}])
        pg.wait_for_timeout(700)
      checks["receiptPreview"]=pg.evaluate("!!document.querySelector('.receipt-preview')")
      # ledger csv download
      pg.evaluate("document.querySelector('[data-go=\"ledger\"]')?.click()"); pg.wait_for_timeout(700)
      try:
        with pg.expect_download(timeout=4000) as dl:
          pg.click("#ledgerCsvBtn")
        checks["ledgerCsv"]=dl.value.suggested_filename
      except Exception as e: checks["ledgerCsv"]=f"FAIL {e}"
      checks["ledgerHasReceipt"]=pg.evaluate("document.body.innerText.includes('receipt.png')")
      # evidence chart
      pg.evaluate("document.querySelector('[data-go=\"evidence\"]')?.click()"); pg.wait_for_timeout(900)
      checks["calChart"]=pg.evaluate("!!document.querySelector('.cal-chart .curve')")
      checks["distRows"]=pg.evaluate("document.querySelectorAll('.dist-row').length")
      results.append({"view":"functional","checks":checks})
    for s in SCREENS:
      if name in ("mobile","small320") and s not in ("today","foster","care","ledger","evidence","more"): continue
      if name=="dark" and s not in ("today","evidence","colony"): continue
      if name=="tablet" and s not in ("today","donor"): continue
      pg.evaluate(f"document.querySelector('[data-go=\"{s}\"]')?.click()")
      pg.wait_for_timeout(850)
      overflow=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
      pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r9-{name}-{s}.png")
      results.append({"view":name,"screen":s,"overflow":overflow,"errors":list(errors)})
      errors.clear()
    ctx.close()
  ctx=b.new_context(viewport={"width":390,"height":844},reduced_motion="reduce")
  pg=ctx.new_page(); errs=[]
  pg.on("pageerror",lambda e: errs.append(str(e)))
  pg.goto(BASE,wait_until="networkidle"); pg.wait_for_timeout(700)
  rm=pg.evaluate("""()=>({reduce:window.__pawLeap?.reduce(),
    overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth})""")
  pg.screenshot(path="/home/hatch/workspace/pawloop/audit/r9-mobile-reduced.png")
  results.append({"view":"reduced-motion","rm":rm,"errors":errs})
  ctx.close(); b.close()
finally: srv.terminate()
print(json.dumps(results,indent=1))
bad=[r for r in results if r.get("overflow",0)>0 or r.get("errors")]
print("BAD:",json.dumps(bad))
