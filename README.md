# PawLoop OS — Shelter Dispatch

Fundraising operating system for small animal shelters and rescuers, built for the
PetFinder.my AI Fur Good Kaggle competition. One animal, one profile, one ledger,
seven sub-projects on shared data: FosterBridge, ColonyCare Grid, CareSplit,
Story Studio, Community Quest + Anti-Abuse, Premium Pet Passport, Donor Match +
Ask Optimizer.

A Long-Wait Risk model (logistic regression, coefficients in `model.json`, trained
by `train_model.py`) drives the dispatch queue, foster stay forecast and kit cost,
donor match ranking, ask recommendation, and Story Studio profile scenarios.
**Current model uses synthetic data only** (labelled in the app) — the official
starter dataset will be inventoried after competition join, and the public Kaggle
notebook will retrain the same pipeline on it.

## Run
Static site, no build step: open `index.html` or serve the folder
(`python3 -m http.server`). All money is simulated and labelled DEMO; production
payments would go through a licensed provider directly to verified shelters.
Demo data is fictional and stored only in the browser.

## Reproduce the model
`python3 train_model.py` regenerates `model.json` (seed fixed, stratified split,
preprocessing fit on train fold only).

MIT licence. Documentation CC BY 4.0.

## Round 2
- Real Story Studio poster export: 1080×1350 PNG via canvas (DEMO stamp included).
- PWA: `manifest.webmanifest` + `sw.js` offline app shell, installable icons.
- Self-hosted fonts (Space Grotesk, IBM Plex Sans/Mono; OFL licences in `fonts/`) — zero external requests.
- Audit fixes: funding capped at campaign target, voucher pool guard + awaiting-receipt status, stricter CSV validation, corrupted localStorage recovery, role/larger-text persistence, mobile subject-first order, queue layout widened.
- Competition joined 25 Dec 2026 (VexorHQ). Final submission gate: Persona identity verification.

## Round 3
Audit P1 fixes (text edits only, not yet visually verified in a browser):
Today queue clicks now keep the selected animal (`sel()` instead of resetting
to queue #1); More-page module icons get an explicit 22px size; Evidence tables
are wrapped in `.table-wrap` so they scroll inside the panel on mobile; every
fund button label is capped at the remaining target (`min(amount, left)`,
`ask()` never floors above what's left) and becomes a disabled "Fully funded
(demo)" at zero; the CareSplit matching pool now actually deducts from the
sponsor pool with a guard and carries a "(demo)" label with the real amount;
the role toast states honestly that role is a view label only in this demo;
keyboard focus moves to the new screen on navigation (double nav binding
removed). Also: pool/trust clamped on load, `aria-pressed` on donor chips,
larger-text and theme toggles.
