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
- First screen proves risk → need → demo money → proof without a click.
- DEMO stamp permanent; money always labelled simulated.
- Nav labels always visible; touch targets ≥48px; WCAG AA both themes.
- No emoji icons (SVG stroke-draw), no inert controls, no copied layouts.
