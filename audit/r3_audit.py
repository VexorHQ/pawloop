import json, sys
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8765/"
SCREENS = ["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence","add","more"]
results = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, vp, dark in [("desktop", {"width":1440,"height":900}, False),
                           ("mobile", {"width":390,"height":844}, False),
                           ("dark", {"width":1440,"height":900}, True)]:
        ctx = b.new_context(viewport=vp, color_scheme="dark" if dark else "light")
        pg = ctx.new_page()
        errors = []
        pg.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        pg.on("pageerror", lambda e: errors.append(str(e)))
        pg.goto(BASE, wait_until="networkidle")
        if dark:
            pg.evaluate("localStorage.setItem('pawloop-theme','dark')")
            pg.reload(wait_until="networkidle")
        for s in SCREENS:
            if name == "mobile" and s not in ("today","more","ledger","evidence"):
                continue
            if name == "dark" and s not in ("today","evidence"):
                continue
            btn = pg.query_selector(f'[data-go="{s}"]')
            if btn and btn.is_visible():
                btn.click()
            else:
                pg.evaluate(f"document.querySelector('[data-go=\"{s}\"]')?.click()")
            pg.wait_for_timeout(450)
            overflow = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            title = pg.evaluate("document.querySelector('#screen h1, #screen h2')?.textContent?.trim() || ''")
            pg.screenshot(path=f"audit/r3-{name}-{s}.png")
            results.append({"view":name,"screen":s,"overflow":overflow,"title":title,"errors":list(errors)})
            errors.clear()
        # P1 checks on today
        pg.evaluate("document.querySelector('[data-go=\"today\"]')?.click()")
        pg.wait_for_timeout(400)
        if name == "desktop":
            rows = pg.query_selector_all(".qrow[data-animal], .queue .qrow, [data-animal]")
            before = pg.evaluate("document.querySelector('.subject h2, .subject h1')?.textContent || ''")
            if len(rows) > 1:
                rows[1].click(); pg.wait_for_timeout(400)
            after = pg.evaluate("document.querySelector('.subject h2, .subject h1')?.textContent || ''")
            results.append({"check":"queue-click","before":before,"after":after,"changed":before!=after})
            fund = pg.query_selector("button.primary")
            results.append({"check":"fund-btn","text":fund.inner_text() if fund else None})
        ctx.close()
    b.close()
print(json.dumps(results, indent=1))
bad = [r for r in results if r.get("overflow",0) > 0 or r.get("errors")]
print("BAD:", json.dumps(bad))
