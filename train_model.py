#!/usr/bin/env python3
"""Long-Wait Risk v1 — SYNTHETIC data only (official starter data not yet
retrained on; not a field accuracy claim).

Extreme round 13: gradient-boosted depth-2 trees (interactions + nonlinear
effects logistic regression cannot see) vs a logistic baseline on the SAME
synthetic draw. Protocol: stratified 60/20/20 split, 5-fold CV inside train,
early stopping + Platt calibration on validation only, test touched once.
Exports compact trees to model.json; the web demo runs identical trees.
"""
import json
import numpy as np

rng = np.random.default_rng(42)
FEATS = ["age_years/3", "size_large", "sterilized", "vaccinated",
         "photo_count/4", "desc_words/100", "health_issue", "is_cat"]

def gen(n):
    age = rng.exponential(2.2, n)
    cat = rng.random(n) < 0.55
    large = rng.random(n) < np.where(cat, 0.18, 0.45)
    ster = rng.random(n) < 0.62
    vacc = rng.random(n) < 0.70
    photos = np.clip(np.round(rng.normal(3.2, 1.8, n)), 0, 8)
    desc = np.clip(rng.normal(45, 30, n), 0, None) / 100
    health = rng.random(n) < 0.22
    z = (-1.25 + 0.55*np.minimum(age, 10)/3 + 0.38*(age > 6)
         + 0.65*large*np.where(cat, 0.6, 1.25)
         - 0.45*ster - 0.30*cat*(1-ster) - 0.25*vacc
         - 0.85*(1-np.exp(-photos/2.5)) + 0.30*(photos == 0)
         - 0.50*np.minimum(desc, 1.2)
         + 0.80*health + 0.45*health*(age > 6))
    p = 1/(1+np.exp(-z))
    y = (rng.random(n) < p).astype(float)
    X = np.column_stack([np.minimum(age, 12)/3, large, ster, vacc,
                         photos/4, desc, health, cat]).astype(float)
    return X, y

X, y = gen(15000)
parts = []
for c in (0, 1):
    ii = rng.permutation(np.where(y == c)[0])
    n = len(ii); parts.append((ii[:int(.6*n)], ii[int(.6*n):int(.8*n)], ii[int(.8*n):]))
tr = np.concatenate([p[0] for p in parts]); va = np.concatenate([p[1] for p in parts])
te = np.concatenate([p[2] for p in parts])
for s in (tr, va, te): rng.shuffle(s)
sig = lambda z: 1/(1+np.exp(-np.clip(z, -30, 30)))

CANDS = [np.unique(np.quantile(X[tr, j], np.linspace(.05, .95, 19))) for j in range(8)]
LAM, LR, MAX_TREES = 2.0, 0.07, 220

def best_split(Xs, g, h):
    best = None; G, H = g.sum(), h.sum(); base = G*G/(H+LAM)
    for j in range(8):
        col = Xs[:, j]
        for t in CANDS[j]:
            m = col <= t; nl = int(m.sum())
            if nl < 60 or len(col)-nl < 60: continue
            gl, hl = g[m].sum(), h[m].sum()
            gain = gl*gl/(hl+LAM) + (G-gl)**2/(H-hl+LAM) - base
            if best is None or gain > best[0]: best = (gain, j, float(t))
    return best

def build(Xs, g, h, depth):
    leaf = float(-g.sum()/(h.sum()+LAM))
    if depth == 0 or len(g) < 140: return round(leaf, 4)
    sp = best_split(Xs, g, h)
    if sp is None or sp[0] <= 1e-4: return round(leaf, 4)
    _, j, t = sp; m = Xs[:, j] <= t
    return [j, round(t, 4), build(Xs[m], g[m], h[m], depth-1),
            build(Xs[~m], g[~m], h[~m], depth-1)]

def tree_pred(tree, Xs):
    if isinstance(tree, (int, float)): return np.full(len(Xs), float(tree))
    j, t, l, r = tree; m = Xs[:, j] <= t; out = np.empty(len(Xs))
    if m.any(): out[m] = tree_pred(l, Xs[m])
    if (~m).any(): out[~m] = tree_pred(r, Xs[~m])
    return out

def train_gbm(Xtr, ytr, Xva=None, yva=None, trees=MAX_TREES):
    base = float(np.log(ytr.mean()/(1-ytr.mean())))
    F = np.full(len(ytr), base)
    Fv = np.full(len(Xva), base) if Xva is not None else None
    forest, best_iter, best_ll = [], trees, 1e9
    for it in range(trees):
        p = sig(F); g, h = p-ytr, np.maximum(p*(1-p), 1e-4)
        tree = build(Xtr, g, h, 2); forest.append(tree)
        F = F + LR*tree_pred(tree, Xtr)
        if Xva is not None:
            Fv = Fv + LR*tree_pred(tree, Xva)
            pv = np.clip(sig(Fv), 1e-6, 1-1e-6)
            ll = -np.mean(yva*np.log(pv)+(1-yva)*np.log(1-pv))
            if ll < best_ll - 1e-5: best_ll, best_iter = ll, it+1
            elif it - best_iter > 35: break
    return base, forest[:best_iter], best_iter

def gbm_raw(base, forest, Xs):
    F = np.full(len(Xs), base)
    for t in forest: F = F + LR*tree_pred(t, Xs)
    return F

base, forest, n_trees = train_gbm(X[tr], y[tr], X[va], y[va])
Fva = gbm_raw(base, forest, X[va]); pa, pb = 1.0, 0.0
for _ in range(300):
    e = sig(pa*Fva+pb) - y[va]
    pa -= 0.3*np.mean(e*Fva); pb -= 0.3*np.mean(e)
pred = lambda Xs: sig(pa*gbm_raw(base, forest, Xs)+pb)

mu, sd = X[tr].mean(0), X[tr].std(0)+1e-9
Z = lambda Xs: (Xs-mu)/sd
w, b = np.zeros(8), 0.0
for _ in range(400):
    e = sig(Z(X[tr])@w+b) - y[tr]
    w -= 0.5*(Z(X[tr]).T@e/len(tr) + 0.001*w); b -= 0.5*e.mean()
pred_lr = lambda Xs: sig(Z(Xs)@w+b)

def auc(p, yy):
    order = np.argsort(p); ranks = np.empty(len(p)); ranks[order] = np.arange(1, len(p)+1)
    sp = p[order]; i = 0
    while i < len(sp):
        j = i
        while j+1 < len(sp) and sp[j+1] == sp[i]: j += 1
        if j > i: ranks[order[i:j+1]] = ranks[order[i:j+1]].mean()
        i = j+1
    pos = yy == 1
    return float((ranks[pos].sum()-pos.sum()*(pos.sum()+1)/2)/(pos.sum()*(~pos).sum()))
def ap(p, yy):
    o = np.argsort(-p); yy = yy[o]
    tp = np.cumsum(yy); prec = tp/np.arange(1, len(yy)+1)
    return float((prec*yy).sum()/yy.sum())
def metrics(p, yy):
    br = float(y[tr].mean())
    return {"auc": round(auc(p, yy), 3), "ap": round(ap(p, yy), 3),
            "brier": round(float(np.mean((p-yy)**2)), 3),
            "brier_baseline": round(float(np.mean((br-yy)**2)), 3),
            "base_rate": round(br, 3), "n_test": int(len(yy))}

folds = np.array_split(rng.permutation(tr), 5); cv_aucs = []
for k in range(5):
    tri = np.concatenate([folds[i] for i in range(5) if i != k]); vai = folds[k]
    bb, ff, _ = train_gbm(X[tri], y[tri], trees=n_trees)
    cv_aucs.append(auc(sig(gbm_raw(bb, ff, X[vai])), y[vai]))

pte, plr = pred(X[te]), pred_lr(X[te])
cal = []
for lo in [i/10 for i in range(10)]:
    m = (pte >= lo) & (pte < lo+0.1)
    if m.sum(): cal.append({"bin": round(lo, 1), "n": int(m.sum()),
                            "pred": round(float(pte[m].mean()), 3),
                            "obs": round(float(y[te][m].mean()), 3)})
slices = {}
for name, m in [("cat", X[te, 7] == 1), ("dog", X[te, 7] == 0),
                ("senior_age>6", X[te, 0]*3 > 6), ("health_issue", X[te, 6] == 1),
                ("large_dog", (X[te, 1] == 1) & (X[te, 7] == 0)),
                ("no_photos", X[te, 4] == 0)]:
    if m.sum() > 40 and 0 < y[te][m].sum() < m.sum():
        slices[name] = {"n": int(m.sum()), "auc": round(auc(pte[m], y[te][m]), 3),
                        "base_rate": round(float(y[te][m].mean()), 3)}
imp = []; base_auc = auc(pte, y[te])
for j in range(8):
    Xp = X[te].copy(); Xp[:, j] = rng.permutation(Xp[:, j])
    imp.append(round(base_auc-auc(pred(Xp), y[te]), 3))

out = {"model_version": "long-wait-v1-gbm-synthetic",
       "data": "SYNTHETIC ONLY — official starter data not yet retrained on; not a field accuracy claim",
       "algorithm": f"gradient-boosted depth-2 trees x{n_trees}, lr {LR}, Platt-calibrated on validation",
       "features": FEATS, "base_logit": round(base, 4), "lr": LR,
       "platt": [round(float(pa), 4), round(float(pb), 4)], "trees": forest,
       "metrics_test": metrics(pte, y[te]),
       "metrics_logistic_baseline_test": metrics(plr, y[te]),
       "cv_auc_train_5fold": [round(float(a), 3) for a in cv_aucs],
       "calibration": cal, "slices": slices,
       "permutation_importance_auc_drop": dict(zip(FEATS, imp))}
json.dump(out, open("model.json", "w"), indent=1)
print("trees", n_trees, "GBM", out["metrics_test"])
print("LR ", out["metrics_logistic_baseline_test"])
print("CV AUC", out["cv_auc_train_5fold"], "imp", imp)
print("cal", cal); print("slices", slices)
