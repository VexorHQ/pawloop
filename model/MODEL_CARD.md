# Model Card — PawLoop Long-Wait Risk v2 (official starter retrain)

**Status 26 Dec 2026: official HGB trained in Kaggle notebook Version #2
(AUC 0.6790 / AP 0.6726 / Brier 0.2258, GroupKFold by RescuerID) and its
exact exported weights are now embedded in the web app.** The notebook export
`model_official.json` (497,453 bytes, 109 trees, 6,649 nodes) is kept in this
folder; `build_official_model_js.py` converts it losslessly to the compact
`../official-model.js` the browser loads before `app.js`. Browser inference
runs all 109 trees with the exported baseline and mean-fold Platt calibration
(coef 0.6579, intercept -0.0586). The web profile does not collect every one
of the 55 training inputs: breed, colour, state, sentiment and photo-metadata
fields take the exported training median/mode, the same imputation the
notebook pipeline applies to missing values. Metrics are official notebook
OOF, not a field-accuracy promise. Final submission / public notebook
publication remains gated on the account holder's Kaggle identity
verification (Persona).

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
Shipped browser model: the full extended HGB — 41 numeric inputs
(age, quantity, fee, video/photo counts, sentiment, photo metadata, name and
description text features, keyword flags, photo-per-quantity, age×quantity)
plus 14 categorical inputs (type, breed 1/2, gender, colours, maturity, fur
length, vaccinated, dewormed, sterilized, health, state), one-hot encoded to
169 transformed features with infrequent-category grouping. The PawLoop
profile supplies species, age, sex, size, sterilized, vaccinated, health,
photo count, description words and story keywords; every other input is
median/mode-imputed from the export, labelled in the Evidence page.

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
4. Re-audit Evidence page screenshots; keep the single headbar DEMO stamp.
5. Publish notebook publicly + final submission only after Persona
   verification by the account holder.

## Limitations
Historical bias inherited; Platt calibration is the mean of fold calibrators
fit on OOF predictions (mild optimism possible); the shipped trees train on
all rows while OOF metrics describe the validation protocol; web profiles
impute breed/colour/state/sentiment/photo-metadata at training median/mode,
so browser scores are exact for the mapped+imputed input, not for a fully
observed listing; description length is approximated from the profile word
count; the calibration chart in the app still shows the legacy synthetic
bins and is not the official model's calibration; score is a prioritisation
aid, not a promise.
