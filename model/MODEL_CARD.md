# Model Card — PawLoop Long-Wait Risk v2 (official starter retrain)

**Status 26 Dec 2026 r27: official HGB trained in Kaggle notebook Version #2
(AUC 0.6790 / AP 0.6726 / Brier 0.2258, GroupKFold RescuerID). Exact
in-browser HGB inference engine shipped in app.js (hgbRisk, categorical +
missing handling, unit-tested); weight export script ready in
export_hgb_weights.py — run it in the notebook and embed OFFICIAL_MODEL
to replace the labelled surrogate. Until then metrics are official OOF,
browser inference is the distilled surrogate, labelled in the UI.**
The Kaggle account has joined PetFinder.my — AI Fur Good and accepted the
rules; the starter mount still has to be verified in a logged-in session,
and final submission / public notebook publication is gated on the account
holder's Kaggle identity verification (Persona). The live web app still
runs `long-wait-v1-gbm-synthetic`, labelled synthetic. Nothing in this card
is a field-accuracy claim until the official run below is executed and its
`report.json` is recorded here.

## Intended use
Prioritise fundraising, foster placement and profile coaching toward
listings predicted to wait longest. **Not** for ranking an animal's worth,
pricing, or withholding support from low-scoring animals. A human shelter
override always wins over the score.

## Data
- Official starter: PetFinder.my Adoption Prediction (train 14,993 × 24
  per public corroboration; verify on the Data tab — see
  `DATA-INVENTORY-R3.md` checklist). Read in place on Kaggle; competition
  data is never copied into this repo or redistributed (Rules §4).
- No donation / foster / colony / clinic-cost label exists in the starter.
  Those PawLoop layers remain labelled rule-based or simulation.
- Local development used a synthetic fixture with the official schema
  (`--make-fixture`), including a rescuer-level random effect so grouping
  matters. Fixture numbers are pipeline smoke tests only.

## Target
- Primary: `AdoptionSpeed >= 3` — still waiting after 30 days.
- Secondary, reported alongside: `AdoptionSpeed == 4` — no adoption after
  ~100 days.
- The label reflects historical adopter + platform behaviour, including
  its biases. The model directs *more* support to predicted long-waiters.

## Features
Web model (shipped to browser, identical trees in `app.js`): age, large
size, sterilized, vaccinated, photo count, description words, health
issue, is-cat — mapped from official columns in `features_web()`. Unknown
codes (0 = not specified, 3 = not sure) collapse to 0 in these binaries;
that information loss is a known limitation.
Extended reference model (notebook only): + gender, maturity, fur length,
dewormed, quantity, fee, video count, name presence, breed-mix, colour
count, state and breed codes as categoricals.

## Validation protocol
- GroupKFold(5) by `RescuerID`, balanced greedy assignment, zero group
  overlap asserted — listing-style leakage cannot inflate the score.
- Inner group split per fold for early stopping; Platt calibration fit on
  out-of-fold predictions (mild optimism in calibration slope is possible;
  bins are reported so it is visible).
- Logistic baseline and extended HistGradientBoosting on identical folds.
- Calibration bins, slice metrics (cat/dog/senior/health/large-dog/
  no-photos/fee-zero/short-description/sterilized-unknown), fold-wise
  permutation importance.
- Final shipped trees train on all rows with the median fold tree count;
  OOF metrics describe the protocol, not the exact shipped trees.

## Smoke-test result (synthetic fixture, 6,000 rows — NOT official)
Web GBM OOF AUC 0.728 / AP 0.490 / Brier 0.167 (baseline 0.193);
logistic OOF AUC 0.733 — on this synthetic draw the trees do not beat
logistic, same honest pattern as v1. Secondary `==4` OOF AUC 0.752.
Extended model skipped locally (no scikit-learn in this VM); it runs on
Kaggle. Export schema parity with `app.js` `risk()` verified; promotion
refusal without `--official-confirmed` verified.

## Promotion checklist (official run)
1. Logged-in Kaggle session: verify Data tab mount + file list against
   `DATA-INVENTORY-R3.md` §5 checklist; record shape/hash from `report.json`.
2. Run notebook end to end on the official starter; record OOF metrics,
   fold AUCs, calibration and slices in this card, replacing the smoke
   section. If extended model beats web model by a wide margin, decide
   explicitly whether to widen web features before promoting.
3. `python train_official.py --official-confirmed --promote-to ../model.json`
   and update `app.js` copy that currently says "synthetic" (Evidence page
   pipeline text + MODEL comment) in the same commit.
4. Re-audit Evidence page screenshots; keep the DEMO money labels.
5. Publish notebook publicly + final submission only after Persona
   verification by the account holder.

## Limitations
Historical bias inherited; unknown-code collapse in web features; no
image/sentiment features yet (starter folders unverified); calibration
fit on OOF; breed/state only in the reference model; score is a
prioritisation aid with uncertainty bands in the app, not a promise.
