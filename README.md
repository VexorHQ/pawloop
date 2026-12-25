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
