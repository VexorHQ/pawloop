#!/usr/bin/env python3
"""Build the public Kaggle notebook from train_official.py so the notebook
code can never drift from the pipeline code. Run: python build_notebook.py"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, "train_official.py")).read()
# Strip shebang + CLI entry; notebook calls run() directly.
src = src.replace("#!/usr/bin/env python3\n", "")
src = src.split('if __name__ == "__main__":')[0].rstrip() + "\n"


def md(text):
    return {"cell_type": "markdown", "metadata": {},
            "source": text.strip().splitlines(keepends=True)}


def code(text):
    return {"cell_type": "code", "execution_count": None, "metadata": {},
            "outputs": [], "source": text.strip().splitlines(keepends=True)}


cells = [
    md("""# PawLoop OS — Long-Wait Risk, retrained on the official starter

**What this notebook does, end to end:** finds the official PetFinder.my
Adoption Prediction starter mounted by Kaggle, audits it in aggregate,
trains Long-Wait Risk (`AdoptionSpeed >= 3`, still waiting after 30 days;
`== 4` reported alongside) with **GroupKFold by RescuerID** so a rescuer's
listings never straddle folds, compares a logistic baseline and an
extended-feature HistGradientBoosting reference on identical folds,
calibrates with Platt on out-of-fold predictions, reports calibration /
slices / permutation importance, and exports the browser model JSON in
exactly the schema the PawLoop web app runs.

**Honest labels:** if the official starter is not attached, the notebook
falls back to a clearly labelled **synthetic schema fixture** so it still
runs end to end — those numbers are a pipeline smoke test, never a field
accuracy claim. Competition data is read in place and never redistributed;
only aggregate metrics and model parameters are written. No scraping of
live PetFinder.my."""),
    md("## 1. Pipeline code (identical to `model/train_official.py` in the repo)"),
    code(src),
    md("""## 2. Load official starter (or labelled synthetic fallback) and train

On Kaggle: join *PetFinder.my — AI Fur Good*, accept the rules, and attach
the starter dataset. The finder checks the known mount paths, then any
`train.csv` under `/kaggle/input` carrying `AdoptionSpeed` + `RescuerID`."""),
    code("""path = find_train_csv()
if path:
    df = pd.read_csv(path)
    label = ("Official PetFinder.my starter (Adoption Prediction), "
             "read in place on Kaggle; aggregates + parameters only")
    print("Official starter found:", path)
else:
    make_fixture("/tmp/pawloop-fixture.csv")
    df = pd.read_csv("/tmp/pawloop-fixture.csv")
    label = ("SYNTHETIC schema fixture — pipeline smoke test only, "
             "NOT official data, NOT a field accuracy claim")
    print("WARNING: official starter not attached — synthetic fallback.")

report, export = run(df, label)
print(json.dumps(report["audit"], indent=1))"""),
    md("## 3. Results — same folds, three models, calibration, slices"),
    code("""for k in ("web_gbm_oof", "web_gbm_fold_aucs", "logistic_baseline_oof",
          "extended_histgb_oof", "secondary_target_eq4_oof", "final_trees"):
    print(k, "=", report[k])
print("\\ncalibration bins (pred vs observed):")
for b in report["calibration_oof"]:
    print(b)
print("\\nslices:")
for k, v in report["slices_oof"].items():
    print(k, v)
print("\\npermutation importance (AUC drop):",
      report["permutation_importance_auc_drop"])"""),
    md("""## 4. Export the browser model + example inference

The export is the exact JSON schema `app.js` runs (`base_logit`, `lr`,
`platt`, depth-2 `trees` over the 8 web features). Promotion over the live
web `model.json` additionally requires human verification that the mount
really is the official starter (`--official-confirmed` in the CLI)."""),
    code("""import math
os.makedirs("/kaggle/working", exist_ok=True)
json.dump(report, open("/kaggle/working/report.json", "w"), indent=1)
json.dump(export, open("/kaggle/working/model_official.json", "w"), indent=1)

def risk(x):
    def tree(t):
        return t if isinstance(t, (int, float)) else tree(
            t[2] if x[t[0]] <= t[1] else t[3])
    z = export["base_logit"] + sum(export["lr"] * tree(t)
                                   for t in export["trees"])
    return 1 / (1 + math.exp(-(export["platt"][0] * z + export["platt"][1])))

# [age_years/3, size_large, sterilized, vaccinated, photo_count/4,
#  desc_words/100, health_issue, is_cat]
print("senior large unsterilised dog, no photos:",
      round(risk([9/3, 1, 0, 0, 0, 0.05, 1, 0]), 3))
print("young sterilised cat, 6 photos, long profile:",
      round(risk([0.5/3, 0, 1, 1, 6/4, 1.2, 0, 1]), 3))"""),
    md("""## 5. Model card (summary — full card: `model/MODEL_CARD.md`)

- **Intended use:** prioritise fundraising, foster placement and profile
  coaching toward listings predicted to wait longest. Never to rank an
  animal's worth or to withhold support.
- **Target:** `AdoptionSpeed >= 3` primary, `== 4` secondary. Historical
  adopter/platform behaviour, not a donation label — no donation, foster,
  colony or clinic-cost label exists in the starter, so those PawLoop
  layers stay labelled rule-based/simulation.
- **Validation:** GroupKFold by RescuerID, inner group split for early
  stopping, Platt on OOF, logistic + extended-feature references on the
  same folds, calibration bins and slice audit reported above.
- **Limitations:** unknown codes (0/3) collapse to 0 in the 8 web
  features; breed/state signal only enters the extended reference model;
  historical bias is inherited; final model trains on all rows with the
  median fold tree count, so OOF metrics describe the protocol, not the
  exact shipped trees.
- **Gate:** public notebook publication / final submission still needs
  the account holder's Kaggle identity verification (Persona)."""),
]

nb = {"cells": cells,
      "metadata": {"kernelspec": {"display_name": "Python 3",
                                  "language": "python", "name": "python3"},
                   "language_info": {"name": "python", "version": "3.11"}},
      "nbformat": 4, "nbformat_minor": 5}
out = os.path.join(HERE, "pawloop-long-wait-official.ipynb")
json.dump(nb, open(out, "w"), indent=1)
print("wrote", out, len(cells), "cells")
