# PawLoop OS — DESIGN.md

Style system in the spirit of styles.refero.design: one coherent direction,
tokens only, adapted from real references Junes supplied (24 Nov 2026),
never copied raw. Identity: **Shelter Dispatch** — a living dispatch board.

## Tokens
- Plum ink `#241631`, lilac mist `#EFEAF6`, one saturated accent: coral
  signal `#E4572E` (motionin.design rule: one saturated element is a focal
  point, two is a palette). Mint/amber are status only, always with a word label.
- Type: Space Grotesk (display, queue numbers, scores), IBM Plex Sans (UI),
  IBM Plex Mono (money/IDs only). Self-hosted subsets.
- Radius scale: 10 / 16 / 22 / 28. Shadow: three layered plum-tinted levels.
- Motion: one spring `cubic-bezier(.34,1.4,.4,1)`, one ease-out; transform and
  opacity only; `prefers-reduced-motion` disables ambient layers.

## References → what changed (26 Dec 2026)
- backgrounds.supply — Bloomhaze/Aurorix moods + halftone/grain tools →
  halftone dot field masked at the top, slow conic bloom behind the aurora.
- motionin.design — liquid glass bead → brand mark breathes on an 8-value
  liquid radius; nothing else competes with coral.
- bencho.dev — edge light, jelly tabs, progressive blur → pointer edge-light
  on panels, jelly squash on active nav icon, blur ramp under the headbar.
- inspora.design — lamp follows cursor, synced parallax → lerped cursor lamp
  (fine pointer only), subject-panel sheen tracking.
- 60fps.design — fade-blur transitions, score rings, option selection →
  blur in screen transition, conic ring around the Long-Wait score, chip pop.
- uxpilot.ai/motion — kinetic type, animated charts → heading words rise in
  stagger (aria-label preserved), progress bars grow with spring settle.
- mobbin.com — real app flows → mobile tab bar active lift like a native
  dock, floating safe-area chrome, search pill.
- horizonx.so — shaders/textures → conic shader sheen sweeping the subject panel.
- styles.refero.design — this file: tokens and rules written down, no new hues.

## Rules
- First screen proves risk → need → simulated money → proof without a click.
- DEMO stamp permanent in the headbar only; money is simulated and said so in plain words, not repeated stamps.
- Nav labels always visible; touch targets ≥48px; WCAG AA both themes.
- No emoji icons (SVG stroke-draw), no inert controls, no copied layouts.

## Round 9 leap (26 Dec 2026)
- Editorial dispatch board: dark live ticker strip with dispatch clock,
  outline queue numerals (coral when selected), magazine subject name/score,
  pill buttons with press physics, scroll progress, hero parallax,
  magnetic primary buttons, keyboard shortcuts 1–0, mobile swipe tabs,
  one-row mobile headbar with circular search.
- Function: foster accept/decline recorded in ledger, CareSplit receipt
  upload with preview (browser-only, awaiting clinic confirmation),
  ledger CSV export, colony region grid with focus flash, Evidence
  calibration curve + live priority distribution, queue thumbnails
  (320px, ~88 KB total vs 1.2 MB full photos).
- Subject defaults to queue #1. Overflow 0 at 1440/1024/390/320 + dark.

## Round 10 (26 Dec 2026)
- CSS merged: styles+motion+inspire+leap → single styles.css (573 lines);
  JS merged: motion+inspire+leap → enhancements.js. One stylesheet, two scripts.
- Impact ribbon KPI glass + Dispatch Allocator: budget slider, greedy
  priority split preview, wait-days covered, commit writes ledger entries.
- Focus-visible ring, print stylesheet. SW pawloop-v10.

## Round 11 (26 Dec 2026)
- Allocator v2 war room: dark plum panel (boldness in one place), strategy
  segmented control (Balanced / Medical first / Foster deadline / Long-wait),
  stacked budget bar, per-row score-mix bar (priority coral / medical amber /
  foster violet) and "up N places vs priority-only" proof.
- Alloc score = long-wait priority (synthetic ML) + medical urgency
  (CareSplit/intake rule) + foster deadline countdown (exp decay, today=100).
  Rule signals labelled everywhere, never sold as model output.
- Triage signal meters on subject, signal tags in queue, deadline pulse
  ≤3 days, impact ribbon gains Medical high + Foster due KPI, strip counts
  medical/deadline, foster queue sorted by deadline, care sorted by urgency,
  donor match explains medical/deadline, Add form captures both signals,
  ledger evidence carries the score breakdown. SW pawloop-v11.

## Round 17 extreme (26 Dec 2026)
- Rescue Sprint Command: new Sprint screen + Today teaser. One executable
  7/14/30-day plan derived live from Long-Wait Risk counterfactuals
  (synthetic, labelled), medical/foster rule signals, readiness gaps and
  funding gaps — 34 actions across 8 animals at seed, owners per action,
  budget allocation greedy by score, impact index labelled estimate.
- Marking done writes ledger proof; profile actions write the lever back
  to the shared registry and rescore every module. Commit plan + CSV export.
- Design: dark plum glass command deck, halftone texture, animated SVG
  route stroke-draw, conic progress ring, glass KPI, textured photo cards
  with 3D tilt on fine pointers, reduced-motion/transparency fallbacks.
- Nav/search/tour/deep-link include Sprint. SW pawloop-v17.

## Round 30 After-Hours Moss (26 Dec 2026)
- Junes: design "gitu-gitu aja", minta referensi lain. Arah baru dari
  referensi Junes sendiri: styles.refero.design (Wise deep moss + lime
  voltage, Figma white gallery), openhype.com (panggung gelap, objek
  bertekstur, angka raksasa), backgrounds.supply Nocturne/Horizon
  (backdrop pita horizon ter-bake), 60fps.design (score ring),
  mobbin.com (dock native).
- Coral/plum/kertas hangat pensiun total (termasuk poster + chart).
  Shell: slab moss menempel tepi (desktop) / dock moss (mobile),
  headbar bukan kotak kaca, strip pita lime, label kalimat biasa,
  judul + angka lebih besar, aksi lime teks moss.
- Koreksi bingkai r29 dipertahankan: panel utama tetap berbingkai,
  kotak bersarang tetap dikurangi. SW pawloop-v30.
