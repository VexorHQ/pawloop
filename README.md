# PawLoop OS — Shelter Dispatch

Fundraising operating system for small animal shelters and rescuers, built for the
PetFinder.my AI Fur Good Kaggle competition. One animal, one profile, one ledger,
seven sub-projects on shared data: FosterBridge, ColonyCare Grid, CareSplit,
Story Studio, Community Quest + Anti-Abuse, Premium Pet Passport, Donor Match +
Ask Optimizer.

A Long-Wait Risk model (gradient-boosted depth-2 trees v1, `model.json`, trained
by `train_model.py`, Platt-calibrated, logistic baseline reported alongside)
drives the dispatch queue, foster stay forecast and kit cost, donor match
ranking, ask recommendation, Story Studio scenarios and the Scenario Lab
counterfactuals. **Current model uses synthetic data only** (labelled in the
app) — the public Kaggle notebook will retrain the same pipeline on the
official starter data.

## Run
Static site, no build step: open `index.html` or serve the folder
(`python3 -m http.server`). All money is simulated; the single DEMO stamp lives in the headbar, and production
payments would go through a licensed provider directly to verified shelters.
Data is fictional and stored only in the browser.

## Reproduce the model
`python3 train_model.py` regenerates `model.json` (seed fixed, stratified
60/20/20 split, 5-fold CV in train, early stopping + Platt calibration on
validation, test touched once, logistic baseline + permutation importance).

MIT licence. Documentation CC BY 4.0.

## Round 2
- Real Story Studio poster export: 1080×1350 PNG via canvas (simulated-money note included).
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
`ask()` never floors above what's left) and becomes a disabled "Fully funded" at zero; the CareSplit matching pool now actually deducts from the
sponsor pool with a guard and carries the real amount;
the role toast states honestly that role is a view label only here;
keyboard focus moves to the new screen on navigation (double nav binding
removed). Also: pool/trust clamped on load, `aria-pressed` on donor chips,
larger-text and theme toggles.

## Round 4
Audit P2/P3 fixes (text edits; visual verification still owed by parent):
deep localStorage validation with per-field clamps (animals, ledger, quests,
fosters, colonies, care, passport, overrides, check-ins, tasks) and a visible
toast when saving fails; money labels cleaned so the headbar DEMO stamp is the only one;
ledger shows human type names, signed amounts (+ in / − out of pool), a
confirm-receipt action for awaiting entries, and `scope="col"` headers;
quests are two-step (start → confirm, self-reported labelled) and the bot
burst can be simulated once; a TNR voucher now sterilises one recorded colony
female (unsterilised count drops, surge rescores, surge floored at 0) and the
field task board has claim/done; Pet Passport premium is once per month with
the RM12 split visible (RM4 shelter pool + RM8 platform, both ledgered) and a
poster-animal picker; clearing an override is ledgered like setting one;
Foster queue lists only shelter/colony animals and matching is species-filtered
with honest size/other-pets scoring; CareSplit milestones derive from each
case's stage and the estimate range is explained against the campaign target;
donor matches outside the species preference are penalised and explained, need
type chips work, monthly is labelled as one recorded gift; Add form gains
sex/status/region/need/target fields with real validation (age checked before
clamping) and duplicate-name rejection; CSV import handles quoted fields,
header rows, case-insensitive species/size, a 100-row cap, duplicate and
wait-range checks; search works on mobile with a close button, focus return,
focus trap, arrow keys and colony/foster/care/passport/evidence hits; nav
`aria-current="page"` only on the active item and More lights up on
sub-pages; strip plurals fixed and no longer a live region; toast timer is
cleared between messages; coral darkened to #C7431F and amber to #96650F
(≈4.9:1 / 5.0:1 on white; dark-mode coral lightened with plum text);
reduced-motion now disables animation entirely; progress bars are clamped
with `aria-valuetext`; ages under a year show in months and
sex/sterilised/vaccinated show on the profile; `<noscript>` message; poster
name shrinks to fit, fonts are awaited, image is cover-cropped, filename is
slugified, story truncation gets an ellipsis; campaign needs have fund
buttons capped at the remaining target; Today donor matches and alternative
amounts are fundable; Evidence flags unstable calibration bins and lists the
model features with weights; reset needs a second confirming click; funding
is double-click guarded. Money stays RM; the headbar DEMO stamp is the single simulated-money label.

## Real representative photography
Basic cartoon animal SVGs were replaced with eight representative real
photographs from Pexels (1200×900 crops, local files, offline-cached).
Profiles remain fictional and are labelled “Representative photo” in the
app; source IDs and licence provenance are in `img/CREDITS.md`. Production
must replace them with shelter-supplied photos of each actual animal.

## Round 11
- Dispatch Allocator v2: budget split now weighs medical urgency (CareSplit
  case or intake flag) and foster placement deadline alongside Long-Wait
  priority, with four strategies (Balanced / Medical first / Foster deadline /
  Long-wait), a stacked budget bar, per-animal score breakdown, and movement
  vs the old priority-only order. Medical/deadline are transparent rule
  signals, labelled as such — only long-wait is the synthetic ML model.
- Triage signal meters, queue signal tags, deadline pulse, medical/deadline
  KPIs, foster queue sorted by deadline, care sorted by urgency, donor match
  explanations, Add form captures medical urgency + foster deadline, ledger
  evidence records the allocator score breakdown. SW `pawloop-v11`.

## Round 12
Foster deadlines are real calendar dates (`fosterDue`, ISO) that count down by
themselves: seed dates are relative to first load, old static `fosterBy` day
counts migrate to today+N on load, overdue placements pin above the new
7-day deadline calendar on Today (click a chip to open FosterBridge), the
Foster screen gains a deadline timeline plus set-date / extend-+7-days
controls (both recorded in the ledger), the Add form uses a real date picker,
CSV imports default to today+14, and a midnight rollover re-renders without
reload. Allocator, donor match, strip, impact ribbon and Evidence all show
the actual due date. Model remains synthetic and labelled; final submission
gate is Persona identity verification by Junes.

## Round 13 — extreme
- Model v1: gradient-boosted depth-2 trees (139 trees, interactions/nonlinear)
  on 15,000 synthetic rows vs logistic baseline on the same draw. Test AUC
  0.719 vs 0.717, AP 0.376 vs 0.379, Brier 0.131 both — reported honestly in
  Evidence; v1 kept for interaction capture, calibration and counterfactual
  levers, not a claimed accuracy jump. 5-fold CV AUC 0.690–0.736.
- Scenario Lab (new screen): what-if levers (photos, profile words, share
  boost, ask size, sterilised/vaccinated/health/foster) recompute risk,
  priority, queue rank, foster forecast, funding ETA, a 30-day forecast chart,
  whole-shelter burn-down, counterfactual lever ranking and a 7-day autopilot
  plan live. Applying a scenario writes to the shared registry and records it
  in the Trust Ledger. Inflow is a labelled assumption.
- Cinematic hero: full-bleed photo, gradient shade, giant name, conic score
  ring; Lab CTA in the action column.
- Audit: 13 screens × desktop/tablet/mobile/320px/dark, overflow 0, console
  errors 0; Lab interaction + apply + corrupt-storage recovery verified.
  Headless FPS on the shared VM is not evidence of device smoothness.

## Round 17 — extreme
- Rescue Sprint Command (new Sprint screen + Today teaser): one executable
  7/14/30-day plan across every animal, derived live from Long-Wait Risk
  counterfactuals (synthetic, labelled), medical/foster rule signals,
  readiness and funding gaps. Owners, budget allocation, impact index
  (labelled estimate), mark-done writes ledger proof, profile actions update
  the shared registry and rescore all modules, commit plan + CSV export.
- Dark plum glass command deck, animated route line, conic progress ring,
  textured photo action cards with 3D tilt, reduced-motion safe.
- Audit: 14 screens × desktop/tablet/mobile/320px/dark, overflow 0, console
  errors 0; horizon/toggle/commit/deep-link verified by real clicks.

## Judging-criteria evidence (r40)

Evidence page now maps all five PetFinder criteria to proof: official slice audit, live decision-impact counts, and a margin calculator whose default matches docs/WRITEUP.md (RM975 gross, about RM62 fees, about RM913 net before human support). Final writeup: docs/WRITEUP.md. Video script: docs/VIDEO-SCRIPT.md.

## Judging-criteria evidence (r50)

Evidence page deepened per criterion: decision value (expected long-waiters
in the top-3 promotion slots vs random 3, funding gap, labelled impact
scenario slider), Brier skill vs base rate (HGB 0.097 vs logistic 0.072),
exact-model lever deltas for the queue head (all 109 trees re-run per lever,
signed, association not causation), input-coverage table (collected vs
median/mode-imputed vs rule-based), downloadable evidence pack JSON, and a
margin calculator extended with human-support cost, fee drag, break-even
donors and halve/double sensitivity. Writeup expanded with decision value,
viability/rollout and risks/safeguards; video script mapped shot-by-shot to
the five criteria with a recording checklist.
