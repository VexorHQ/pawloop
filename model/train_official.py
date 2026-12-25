#!/usr/bin/env python3
"""PawLoop Long-Wait Risk — retrain pipeline for the OFFICIAL PetFinder.my
starter data (Adoption Prediction), prepared 26 Dec 2026.

What this does
--------------
Trains the Long-Wait Risk model on the official starter train.csv
(AdoptionSpeed ordinal 0-4) with leakage-safe validation:
  * Primary target:  AdoptionSpeed >= 3  (still waiting after 30 days)
  * Secondary target reported alongside: AdoptionSpeed == 4 (>~100 days)
  * GroupKFold by RescuerID (a rescuer's listings never straddle folds,
    so listing-style leakage cannot inflate the score)
  * Two models on identical folds:
      A) web-compatible gradient-boosted depth-2 trees on the same
         8 features the PawLoop web app uses -> exports model JSON in
         exactly the schema app.js already runs (base_logit/lr/platt/trees)
      B) extended-feature HistGradientBoosting (scikit-learn, if present)
         as an upper-bound reference; NOT shipped to the browser
  * Logistic-regression baseline on the same folds
  * Platt calibration fit on out-of-fold predictions, calibration bins,
    slice metrics (cat/dog/senior/health/large-dog/no-photos/fee-zero),
    fold-wise permutation importance

Data rules (competition Rules section 4)
----------------------------------------
Competition data is NEVER redistributed by this pipeline: it reads the
Kaggle-mounted starter in place, writes only aggregate metrics and model
parameters, and refuses to promote an export over the web model.json
unless --official-confirmed is passed after a human verifies the mount.
No scraping of live PetFinder.my. Local smoke tests use a clearly
labelled SYNTHETIC fixture with the official column schema
(--make-fixture), never real competition rows.

Usage
-----
  # On Kaggle (starter mounted, joined + rules accepted):
  python train_official.py --out /kaggle/working/pawloop-model
  # Local smoke test on synthetic schema fixture:
  python train_official.py --make-fixture /tmp/fixture.csv
  python train_official.py --input /tmp/fixture.csv --out /tmp/pawloop-model
"""
import argparse
import glob
import hashlib
import json
import os
import sys

import numpy as np
import pandas as pd

SEED = 42
WEB_FEATURES = ["age_years/3", "size_large", "sterilized", "vaccinated",
                "photo_count/4", "desc_words/100", "health_issue", "is_cat"]
REQUIRED_COLS = ["Type", "Age", "Breed1", "Breed2", "Gender", "Color1",
                 "Color2", "Color3", "MaturitySize", "FurLength",
                 "Vaccinated", "Dewormed", "Sterilized", "Health",
                 "Quantity", "Fee", "State", "RescuerID", "VideoAmt",
                 "Description", "PhotoAmt", "AdoptionSpeed"]
CANDIDATE_PATHS = [
    "/kaggle/input/competitions/petfinder-ai-fur-good/"
    "petfinder-adoption-prediction/train/train.csv",
    "/kaggle/input/petfinder-ai-fur-good/"
    "petfinder-adoption-prediction/train/train.csv",
    "/kaggle/input/petfinder-adoption-prediction/train/train.csv",
]

# ---------------------------------------------------------------- data ---

def find_train_csv(explicit=None):
    """Locate the official starter train.csv without copying it anywhere."""
    if explicit:
        return explicit
    for p in CANDIDATE_PATHS:
        if os.path.exists(p):
            return p
    for p in sorted(glob.glob("/kaggle/input/**/train.csv", recursive=True)):
        try:
            head = pd.read_csv(p, nrows=2)
        except Exception:
            continue
        if "AdoptionSpeed" in head.columns and "RescuerID" in head.columns:
            return p
    return None


def audit(df):
    """Aggregate-only audit. No row-level data leaves this function."""
    return {
        "rows": int(len(df)), "cols": int(df.shape[1]),
        "target_dist": {str(k): int(v) for k, v in
                        df["AdoptionSpeed"].value_counts().sort_index().items()},
        "long_wait_rate_ge3": round(float((df["AdoptionSpeed"] >= 3).mean()), 4),
        "long_stay_rate_eq4": round(float((df["AdoptionSpeed"] == 4).mean()), 4),
        "rescuer_groups": int(df["RescuerID"].nunique()),
        "missing_per_col": {c: int(df[c].isna().sum()) for c in df.columns
                            if df[c].isna().sum()},
        "dup_petid": int(df["PetID"].duplicated().sum()) if "PetID" in df else None,
    }


def features_web(df):
    """Official columns -> the exact 8 scaled features app.js feeds the trees.
    Unknown codes (0/3 = not specified / not sure) map to 0 for the binary
    web features; the extended model below keeps them as their own signal."""
    desc_words = df["Description"].fillna("").astype(str).str.split().str.len()
    X = np.column_stack([
        np.minimum(df["Age"].fillna(0).clip(0, 240) / 12.0, 12) / 3,
        (df["MaturitySize"] >= 3).astype(float),
        (df["Sterilized"] == 1).astype(float),
        (df["Vaccinated"] == 1).astype(float),
        df["PhotoAmt"].fillna(0).clip(0, 30) / 4,
        desc_words.clip(0, 2000) / 100,
        (df["Health"] >= 2).astype(float),
        (df["Type"] == 2).astype(float),
    ]).astype(float)
    return X


EXT_FEATURES = ["age_months_log", "is_cat", "gender", "maturity_size",
                "fur_length", "vaccinated", "dewormed", "sterilized",
                "health", "quantity", "fee_log1p", "fee_zero", "video_amt",
                "photo_amt", "desc_words_log", "desc_chars_log",
                "name_present", "breed2_present", "color_count",
                "mixed_breed1", "state_code", "breed1_code"]


def features_ext(df):
    desc = df["Description"].fillna("").astype(str)
    name = df.get("Name", pd.Series([""] * len(df))).fillna("").astype(str)
    X = np.column_stack([
        np.log1p(df["Age"].fillna(0).clip(0, 240)),
        (df["Type"] == 2).astype(float),
        df["Gender"].fillna(0), df["MaturitySize"].fillna(0),
        df["FurLength"].fillna(0), df["Vaccinated"].fillna(0),
        df["Dewormed"].fillna(0), df["Sterilized"].fillna(0),
        df["Health"].fillna(0), df["Quantity"].fillna(1).clip(1, 50),
        np.log1p(df["Fee"].fillna(0).clip(0, 100000)),
        (df["Fee"].fillna(0) == 0).astype(float),
        df["VideoAmt"].fillna(0).clip(0, 20),
        df["PhotoAmt"].fillna(0).clip(0, 30),
        np.log1p(desc.str.split().str.len()),
        np.log1p(desc.str.len()),
        (~name.str.strip().isin(["", "No Name Yet"])).astype(float),
        (df["Breed2"].fillna(0) != 0).astype(float),
        (df[["Color1", "Color2", "Color3"]].fillna(0) != 0).sum(axis=1),
        df["Breed1"].isin([307, 265, 266]).astype(float),
        pd.factorize(df["State"])[0].astype(float),
        pd.factorize(df["Breed1"])[0].astype(float),
    ]).astype(float)
    return X


# ------------------------------------------------------- group K-fold ----

def group_kfold(groups, n_splits=5, seed=SEED):
    """Balanced GroupKFold: whole RescuerID groups assigned greedily to the
    currently smallest fold. Asserts zero group overlap between folds."""
    rng = np.random.default_rng(seed)
    uniq, counts = np.unique(groups, return_counts=True)
    order = rng.permutation(len(uniq))
    uniq, counts = uniq[order], counts[order]
    order = np.argsort(-counts)
    fold_of_group, fold_sizes = {}, np.zeros(n_splits)
    for i in order:
        f = int(np.argmin(fold_sizes))
        fold_of_group[uniq[i]] = f
        fold_sizes[f] += counts[i]
    fold_id = np.array([fold_of_group[g] for g in groups])
    folds = []
    for f in range(n_splits):
        va = np.where(fold_id == f)[0]
        tr = np.where(fold_id != f)[0]
        assert not set(groups[tr]) & set(groups[va]), "group leakage!"
        folds.append((tr, va))
    return folds


# ------------------------------------------------------------- GBM -------

LAM, LR, MAX_TREES = 2.0, 0.07, 400
sig = lambda z: 1 / (1 + np.exp(-np.clip(z, -30, 30)))  # noqa: E731


class GBM:
    """Depth-2 gradient-boosted trees, same export format as train_model.py."""

    def fit(self, X, y, Xva=None, yva=None):
        self.cands = [np.unique(np.quantile(X[:, j], np.linspace(.05, .95, 19)))
                      for j in range(X.shape[1])]
        self.base = float(np.log(y.mean() / (1 - y.mean())))
        F = np.full(len(y), self.base)
        Fv = np.full(len(Xva), self.base) if Xva is not None else None
        self.trees, best_iter, best_ll = [], MAX_TREES, 1e9
        for it in range(MAX_TREES):
            p = sig(F)
            tree = self._build(X, p - y, np.maximum(p * (1 - p), 1e-4), 2)
            self.trees.append(tree)
            F = F + LR * self._pred_tree(tree, X)
            if Xva is not None:
                Fv = Fv + LR * self._pred_tree(tree, Xva)
                pv = np.clip(sig(Fv), 1e-6, 1 - 1e-6)
                ll = -np.mean(yva * np.log(pv) + (1 - yva) * np.log(1 - pv))
                if ll < best_ll - 1e-5:
                    best_ll, best_iter = ll, it + 1
                elif it - best_iter > 40:
                    break
        self.trees = self.trees[:best_iter]
        self.n_trees = best_iter
        return self

    def _best_split(self, X, g, h):
        best, G, H = None, g.sum(), h.sum()
        base = G * G / (H + LAM)
        for j in range(X.shape[1]):
            col = X[:, j]
            for t in self.cands[j]:
                m = col <= t
                nl = int(m.sum())
                if nl < 60 or len(col) - nl < 60:
                    continue
                gl, hl = g[m].sum(), h[m].sum()
                gain = gl * gl / (hl + LAM) + (G - gl) ** 2 / (H - hl + LAM) - base
                if best is None or gain > best[0]:
                    best = (gain, j, float(t))
        return best

    def _build(self, X, g, h, depth):
        leaf = float(-g.sum() / (h.sum() + LAM))
        if depth == 0 or len(g) < 140:
            return round(leaf, 4)
        sp = self._best_split(X, g, h)
        if sp is None or sp[0] <= 1e-4:
            return round(leaf, 4)
        _, j, t = sp
        m = X[:, j] <= t
        return [j, round(t, 4), self._build(X[m], g[m], h[m], depth - 1),
                self._build(X[~m], g[~m], h[~m], depth - 1)]

    @staticmethod
    def _pred_tree(tree, X):
        if isinstance(tree, (int, float)):
            return np.full(len(X), float(tree))
        j, t, l, r = tree
        m = X[:, j] <= t
        out = np.empty(len(X))
        if m.any():
            out[m] = GBM._pred_tree(l, X[m])
        if (~m).any():
            out[~m] = GBM._pred_tree(r, X[~m])
        return out

    def raw(self, X):
        F = np.full(len(X), self.base)
        for t in self.trees:
            F = F + LR * self._pred_tree(t, X)
        return F


# ------------------------------------------------------------ metrics ----

def auc(p, y):
    order = np.argsort(p)
    ranks = np.empty(len(p))
    ranks[order] = np.arange(1, len(p) + 1)
    sp, i = p[order], 0
    while i < len(sp):
        j = i
        while j + 1 < len(sp) and sp[j + 1] == sp[i]:
            j += 1
        if j > i:
            ranks[order[i:j + 1]] = ranks[order[i:j + 1]].mean()
        i = j + 1
    pos = y == 1
    return float((ranks[pos].sum() - pos.sum() * (pos.sum() + 1) / 2)
                 / (pos.sum() * (~pos).sum()))


def ap(p, y):
    o = np.argsort(-p)
    yy = y[o]
    tp = np.cumsum(yy)
    return float(((tp / np.arange(1, len(yy) + 1)) * yy).sum() / yy.sum())


def metrics(p, y, base_rate):
    return {"auc": round(auc(p, y), 4), "ap": round(ap(p, y), 4),
            "brier": round(float(np.mean((p - y) ** 2)), 4),
            "brier_baseline": round(float(np.mean((base_rate - y) ** 2)), 4),
            "base_rate": round(float(base_rate), 4), "n": int(len(y))}


def platt_fit(raw, y):
    a, b = 1.0, 0.0
    for _ in range(500):
        e = sig(a * raw + b) - y
        a -= 0.3 * np.mean(e * raw)
        b -= 0.3 * np.mean(e)
    return float(a), float(b)


def logistic_oof(X, y, folds):
    oof = np.zeros(len(y))
    for tr, va in folds:
        mu, sd = X[tr].mean(0), X[tr].std(0) + 1e-9
        Ztr, Zva = (X[tr] - mu) / sd, (X[va] - mu) / sd
        w, b = np.zeros(X.shape[1]), 0.0
        for _ in range(500):
            e = sig(Ztr @ w + b) - y[tr]
            w -= 0.5 * (Ztr.T @ e / len(tr) + 0.001 * w)
            b -= 0.5 * e.mean()
        oof[va] = sig(Zva @ w + b)
    return oof


def extended_oof(X, y, folds):
    """HistGradientBoosting reference model; skipped cleanly without sklearn."""
    try:
        from sklearn.ensemble import HistGradientBoostingClassifier
    except ImportError:
        return None, "scikit-learn not available in this environment"
    cat = [EXT_FEATURES.index(c) for c in
           ("gender", "maturity_size", "fur_length", "vaccinated", "dewormed",
            "sterilized", "health", "state_code", "breed1_code")]
    oof = np.zeros(len(y))
    for tr, va in folds:
        m = HistGradientBoostingClassifier(
            max_depth=3, learning_rate=0.06, max_iter=400,
            early_stopping=True, validation_fraction=0.15,
            categorical_features=cat, random_state=SEED)
        m.fit(X[tr], y[tr])
        oof[va] = m.predict_proba(X[va])[:, 1]
    return oof, "HistGradientBoosting depth-3, categorical state/breed"


# --------------------------------------------------------------- main ----

def run(df, source_label):
    missing = [c for c in REQUIRED_COLS if c not in df.columns]
    if missing:
        raise SystemExit(f"Missing required columns: {missing}")
    y = (df["AdoptionSpeed"] >= 3).astype(float).values
    y4 = (df["AdoptionSpeed"] == 4).astype(float).values
    groups = df["RescuerID"].astype(str).values
    folds = group_kfold(groups, 5)
    X = features_web(df)

    # OOF web GBM: inner group split of each train fold for early stopping
    oof_raw, fold_models, fold_aucs = np.zeros(len(y)), [], []
    rng = np.random.default_rng(SEED)
    for tr, va in folds:
        inner = group_kfold(groups[tr], 6, seed=int(rng.integers(1e6)))[0]
        itr, iva = tr[inner[0]], tr[inner[1]]
        m = GBM().fit(X[itr], y[itr], X[iva], y[iva])
        oof_raw[va] = m.raw(X[va])
        fold_models.append(m)
        fold_aucs.append(round(auc(sig(oof_raw[va]), y[va]), 4))
    pa, pb = platt_fit(oof_raw, y)
    oof = sig(pa * oof_raw + pb)

    # Secondary target ==4, same folds, fixed tree count = median fold trees
    med_trees = int(np.median([m.n_trees for m in fold_models]))
    oof4_raw = np.zeros(len(y))
    for tr, va in folds:
        m = GBM()
        m.cands = [np.unique(np.quantile(X[tr, j], np.linspace(.05, .95, 19)))
                   for j in range(X.shape[1])]
        m.base = float(np.log(y4[tr].mean() / (1 - y4[tr].mean())))
        F, m.trees = np.full(len(tr), m.base), []
        for _ in range(med_trees):
            p = sig(F)
            t = m._build(X[tr], p - y4[tr], np.maximum(p * (1 - p), 1e-4), 2)
            m.trees.append(t)
            F = F + LR * m._pred_tree(t, X[tr])
        oof4_raw[va] = m.raw(X[va])
    pa4, pb4 = platt_fit(oof4_raw, y4)
    oof4 = sig(pa4 * oof4_raw + pb4)

    # Calibration bins + slices on OOF
    cal = []
    for lo in [i / 10 for i in range(10)]:
        m = (oof >= lo) & (oof < lo + 0.1)
        if m.sum():
            cal.append({"bin": round(lo, 1), "n": int(m.sum()),
                        "pred": round(float(oof[m].mean()), 3),
                        "obs": round(float(y[m].mean()), 3)})
    desc_words = df["Description"].fillna("").astype(str).str.split().str.len()
    slice_defs = {
        "cat": df["Type"].values == 2, "dog": df["Type"].values == 1,
        "senior_age>6y": df["Age"].fillna(0).values > 72,
        "health_issue": df["Health"].fillna(0).values >= 2,
        "large_dog": (df["MaturitySize"].values >= 3) & (df["Type"].values == 1),
        "no_photos": df["PhotoAmt"].fillna(0).values == 0,
        "fee_zero": df["Fee"].fillna(0).values == 0,
        "short_desc<10w": desc_words.values < 10,
        "sterilized_unknown": df["Sterilized"].values == 3,
    }
    slices = {}
    for name, m in slice_defs.items():
        if m.sum() > 40 and 0 < y[m].sum() < m.sum():
            slices[name] = {"n": int(m.sum()), "auc": round(auc(oof[m], y[m]), 4),
                            "base_rate": round(float(y[m].mean()), 4),
                            "mean_pred": round(float(oof[m].mean()), 4)}

    # Fold-wise permutation importance (each fold model on its own val fold)
    imp = np.zeros(X.shape[1])
    for (tr, va), m in zip(folds, fold_models):
        base_auc = auc(sig(m.raw(X[va])), y[va])
        for j in range(X.shape[1]):
            Xp = X[va].copy()
            Xp[:, j] = rng.permutation(Xp[:, j])
            imp[j] += (base_auc - auc(sig(m.raw(Xp)), y[va])) / len(folds)

    # Baselines / reference on identical folds
    oof_lr = logistic_oof(X, y, folds)
    oof_ext, ext_note = extended_oof(features_ext(df), y, folds)

    # Final web model on all rows, tree count = median fold count
    final = GBM()
    final.cands = [np.unique(np.quantile(X[:, j], np.linspace(.05, .95, 19)))
                   for j in range(X.shape[1])]
    final.base = float(np.log(y.mean() / (1 - y.mean())))
    F, final.trees = np.full(len(y), final.base), []
    for _ in range(med_trees):
        p = sig(F)
        t = final._build(X, p - y, np.maximum(p * (1 - p), 1e-4), 2)
        final.trees.append(t)
        F = F + LR * final._pred_tree(t, X)
    final.n_trees = med_trees

    report = {
        "source": source_label,
        "audit": audit(df),
        "protocol": "GroupKFold(5) by RescuerID, inner group split early "
                    "stopping, Platt on OOF, seed 42",
        "primary_target": "AdoptionSpeed>=3 (waiting after 30 days)",
        "web_gbm_oof": metrics(oof, y, y.mean()),
        "web_gbm_fold_aucs": fold_aucs,
        "logistic_baseline_oof": metrics(oof_lr, y, y.mean()),
        "extended_histgb_oof": (metrics(oof_ext, y, y.mean())
                                if oof_ext is not None else None),
        "extended_note": ext_note,
        "secondary_target_eq4_oof": metrics(oof4, y4, y4.mean()),
        "calibration_oof": cal, "slices_oof": slices,
        "permutation_importance_auc_drop":
            {f: round(float(v), 4) for f, v in zip(WEB_FEATURES, imp)},
        "final_trees": med_trees,
    }
    export = {
        "model_version": "long-wait-v2-gbm-official-starter",
        "data": source_label,
        "algorithm": f"gradient-boosted depth-2 trees x{med_trees}, lr {LR}, "
                     "Platt-calibrated on GroupKFold OOF by RescuerID",
        "features": WEB_FEATURES,
        "base_logit": round(final.base, 4), "lr": LR,
        "platt": [round(pa, 4), round(pb, 4)], "trees": final.trees,
        "metrics_oof": report["web_gbm_oof"],
        "metrics_logistic_baseline_oof": report["logistic_baseline_oof"],
        "cv_groupkfold_auc": fold_aucs,
        # Compatibility aliases so the current app.js Evidence page (which
        # reads metrics_test / cv_auc_train_5fold) does not break on
        # promotion. Values are OOF, labelled as such in "data" above;
        # app.js copy must still be updated at promotion time (MODEL_CARD).
        "metrics_test": report["web_gbm_oof"],
        "metrics_logistic_baseline_test": report["logistic_baseline_oof"],
        "cv_auc_train_5fold": fold_aucs,
        "calibration": cal, "slices": slices,
        "permutation_importance_auc_drop":
            report["permutation_importance_auc_drop"],
    }
    return report, export


def make_fixture(path, n=6000):
    """SYNTHETIC rows with the official schema, for local smoke tests only.
    Rescuer-level random effect included so GroupKFold actually matters."""
    rng = np.random.default_rng(SEED)
    rescuers = np.array([f"synth-rescuer-{i}" for i in range(700)])
    r_idx = rng.integers(0, len(rescuers), n)
    r_effect = rng.normal(0, 0.5, len(rescuers))[r_idx]
    is_cat = rng.random(n) < 0.55
    age_m = np.clip(rng.exponential(18, n), 0, 180)
    maturity = rng.choice([0, 1, 2, 3, 4], n, p=[.08, .3, .35, .2, .07])
    ster = rng.choice([1, 2, 3], n, p=[.55, .3, .15])
    vacc = rng.choice([1, 2, 3], n, p=[.65, .2, .15])
    health = rng.choice([0, 1, 2, 3], n, p=[.1, .68, .17, .05])
    photos = np.clip(np.round(rng.normal(3.2, 1.9, n)), 0, 12)
    desc_w = np.clip(rng.normal(45, 32, n), 0, 220)
    z = (-1.5 + 0.5 * np.minimum(age_m / 12, 10) / 3 + 0.55 * (maturity >= 3)
         - 0.45 * (ster == 1) - 0.25 * (vacc == 1)
         - 0.8 * (1 - np.exp(-photos / 2.5)) - 0.5 * np.minimum(desc_w / 100, 1.2)
         + 0.8 * (health >= 2) + r_effect)
    speed = np.digitize(z + rng.normal(0, 1.1, n), [-2.6, -1.9, -1.2, -0.3])
    words = ["gentle", "playful", "rescued", "kitten", "puppy", "healthy",
             "litter", "trained", "shy", "active"]
    df = pd.DataFrame({
        "Type": np.where(is_cat, 2, 1),
        "Name": rng.choice(["Milo", "Siti", "", "No Name Yet", "Kopi"], n),
        "Age": age_m.round().astype(int),
        "Breed1": np.where(is_cat, rng.choice([265, 266, 291], n),
                           rng.choice([307, 109, 141], n)),
        "Breed2": rng.choice([0, 0, 0, 265, 307], n),
        "Gender": rng.choice([1, 2, 3], n, p=[.47, .47, .06]),
        "Color1": rng.integers(1, 8, n), "Color2": rng.integers(0, 8, n),
        "Color3": rng.integers(0, 8, n), "MaturitySize": maturity,
        "FurLength": rng.choice([0, 1, 2, 3], n, p=[.1, .55, .25, .1]),
        "Vaccinated": vacc, "Dewormed": rng.choice([1, 2, 3], n, p=[.6, .25, .15]),
        "Sterilized": ster, "Health": health,
        "Quantity": rng.choice([1, 1, 1, 2, 3], n),
        "Fee": rng.choice([0, 0, 50, 100, 150, 300], n),
        "State": rng.choice([41326, 41401, 41324, 41415], n),
        "RescuerID": rescuers[r_idx],
        "VideoAmt": rng.choice([0, 0, 0, 1], n),
        "Description": [" ".join(rng.choice(words, int(w))) if w else ""
                        for w in desc_w],
        "PetID": [f"synth-pet-{i}" for i in range(n)],
        "PhotoAmt": photos.astype(int), "AdoptionSpeed": speed,
    })
    df.to_csv(path, index=False)
    print(f"SYNTHETIC fixture written: {path} ({n} rows, official schema, "
          "NOT competition data)")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--input", help="explicit train.csv path")
    ap.add_argument("--out", default="pawloop-model-out")
    ap.add_argument("--make-fixture", metavar="PATH")
    ap.add_argument("--official-confirmed", action="store_true",
                    help="human verified the mount is the official starter; "
                         "required before any promotion over web model.json")
    ap.add_argument("--promote-to", metavar="PATH",
                    help="copy export over this model.json (needs "
                         "--official-confirmed)")
    args = ap.parse_args()
    if args.make_fixture:
        make_fixture(args.make_fixture)
        return
    path = find_train_csv(args.input)
    if not path or not os.path.exists(path):
        sys.exit("Official starter train.csv not found. Join the competition "
                 "+ accept rules, attach the starter dataset, or pass "
                 "--input. Nothing was trained; no data was downloaded.")
    df = pd.read_csv(path)
    is_fixture = "synth" in str(df.get("RescuerID", pd.Series([""])).iloc[0])
    label = ("SYNTHETIC schema fixture — pipeline smoke test only, "
             "NOT official data, NOT a field accuracy claim" if is_fixture
             else "Official PetFinder.my starter (Adoption Prediction), "
                  "read in place on Kaggle; aggregates + parameters only")
    if args.promote_to and (is_fixture or not args.official_confirmed):
        sys.exit("Refusing to promote: fixture data or missing "
                 "--official-confirmed human verification.")
    report, export = run(df, label)
    report["input_sha256_prefix"] = hashlib.sha256(
        open(path, "rb").read()).hexdigest()[:12]
    os.makedirs(args.out, exist_ok=True)
    json.dump(report, open(os.path.join(args.out, "report.json"), "w"), indent=1)
    json.dump(export, open(os.path.join(args.out, "model_official.json"), "w"),
              indent=1)
    if args.promote_to:
        json.dump(export, open(args.promote_to, "w"), indent=1)
        print(f"Promoted export -> {args.promote_to}")
    print(json.dumps({k: report[k] for k in
                      ("audit", "web_gbm_oof", "web_gbm_fold_aucs",
                       "logistic_baseline_oof", "extended_histgb_oof",
                       "secondary_target_eq4_oof", "final_trees")}, indent=1))
    print(f"Wrote {args.out}/report.json + model_official.json")


if __name__ == "__main__":
    main()
