"""Headbar auto-hide audit: hide on scroll down, reveal on scroll up.
Usage: PYTHONNOUSERSITE=0 python3 audit/headbar_audit.py [serve_dir]
Screenshots land in audit/headbar-{desktop,mobile}-{hidden,revealed}.png
"""
import subprocess, sys, time, json, os
from playwright.sync_api import sync_playwright

SERVE = sys.argv[1] if len(sys.argv) > 1 else "/home/hatch/workspace/pawloop"
OUT = "/home/hatch/workspace/pawloop/audit"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8791", "--bind", "127.0.0.1"],
                       cwd=SERVE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
BASE = "http://127.0.0.1:8791/"
res = {}

def head_state(pg):
    return pg.evaluate("""(() => { const h = document.querySelector('#headbar');
      const r = h.getBoundingClientRect(), cs = getComputedStyle(h);
      return {hidden: h.classList.contains('head-hidden'), top: Math.round(r.top),
              bottom: Math.round(r.bottom), opacity: cs.opacity,
              visibility: cs.visibility, transform: cs.transform,
              scrollY: Math.round(scrollY)}; })()""")

def scroll_steps(pg, target, step=150):
    pg.evaluate("""async ([target, step]) => {
      const dir = Math.sign(target - scrollY);
      while (Math.abs(target - scrollY) > Math.abs(step)) {
        scrollTo({top: scrollY + dir * Math.abs(step), behavior: 'instant'});
        await new Promise(r => setTimeout(r, 60));
      }
      scrollTo({top: target, behavior: 'instant'});
    }""", [target, step])
    pg.wait_for_timeout(550)

try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        for name, vp in [("desktop", {"width": 1440, "height": 900}),
                         ("mobile", {"width": 390, "height": 844})]:
            ctx = b.new_context(viewport=vp)
            pg = ctx.new_page(); errors = []
            pg.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            pg.on("pageerror", lambda e: errors.append(str(e)))
            pg.goto(BASE, wait_until="domcontentloaded"); pg.wait_for_timeout(700)
            pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded")
            pg.wait_for_timeout(900)
            checks = {"at_top": head_state(pg)}
            scroll_steps(pg, 1000)
            checks["after_scroll_down"] = head_state(pg)
            pg.screenshot(path=f"{OUT}/headbar-{name}-hidden.png")
            scroll_steps(pg, 760, step=80)
            checks["after_scroll_up"] = head_state(pg)
            pg.screenshot(path=f"{OUT}/headbar-{name}-revealed.png")
            # pinned while focus is inside the headbar
            pg.evaluate("document.querySelector('#searchBtn').focus()")
            pg.wait_for_timeout(150)
            scroll_steps(pg, 1200)
            checks["focused_scroll_down"] = head_state(pg)
            pg.evaluate("document.activeElement.blur()")
            scroll_steps(pg, 0, step=300)
            checks["back_at_top"] = head_state(pg)
            checks["overflow"] = pg.evaluate(
                "document.documentElement.scrollWidth-document.documentElement.clientWidth")
            checks["errors"] = errors
            res[name] = checks
            ctx.close()
        # reduced motion: fade only, no travel
        ctx = b.new_context(viewport={"width": 390, "height": 844},
                            reduced_motion="reduce")
        pg = ctx.new_page()
        pg.goto(BASE, wait_until="domcontentloaded"); pg.wait_for_timeout(900)
        scroll_steps(pg, 1000)
        res["reduced_motion"] = head_state(pg)
        ctx.close(); b.close()
finally:
    srv.terminate()

print(json.dumps(res, indent=1))
ok = True
for name in ("desktop", "mobile"):
    c = res[name]
    ok &= not c["at_top"]["hidden"] and c["at_top"]["bottom"] > 0
    ok &= c["after_scroll_down"]["hidden"] and c["after_scroll_down"]["bottom"] <= 0
    ok &= c["after_scroll_down"]["visibility"] == "hidden"
    ok &= not c["after_scroll_up"]["hidden"] and c["after_scroll_up"]["bottom"] > 0
    ok &= not c["focused_scroll_down"]["hidden"]
    ok &= not c["back_at_top"]["hidden"]
    ok &= c["overflow"] == 0 and not c["errors"]
ok &= res["reduced_motion"]["hidden"] and res["reduced_motion"]["transform"] == "none"
print("HEADBAR AUDIT", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
