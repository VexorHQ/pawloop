"""Export a fitted sklearn HistGradientBoostingClassifier to compact JSON
for exact in-browser inference in PawLoop app.js (hgbRisk()).

Run inside the Kaggle notebook after fitting the official model:

    from export_hgb_weights import export_hgb
    export_hgb(model, FEATURE_NAMES, platt=(a, b), path="model_official.json")

Then embed the JSON as OFFICIAL_MODEL in app.js. Node format per tree:
[feature, threshold, left, right, value, missing_go_to_left, is_leaf,
 is_categorical, cat_bitset_words...]  (cat words only when categorical)
Raw score = baseline_prediction + sum(leaf values); probability =
sigmoid(platt_a * raw + platt_b). No competition data is exported,
only model parameters.
"""
import json


def _node_arrays(predictor):
    nodes = predictor.nodes
    fields = nodes.dtype.names
    out = []
    for n in nodes:
        row = [int(n["feature_idx"]) if "feature_idx" in fields else int(n["feature"]),
               float(n["threshold"]) if "threshold" in fields else float(n["num_threshold"]),
               int(n["left"]), int(n["right"]), float(n["value"]),
               int(bool(n["missing_go_to_left"])), int(bool(n["is_leaf"])),
               int(bool(n["is_categorical"])) if "is_categorical" in fields else 0]
        if row[7] and "cat_threshold" in fields:
            row += [int(w) for w in n["cat_threshold"]]
        out.append(row)
    return out


def export_hgb(model, feature_names, platt=(1.0, 0.0), path="model_official.json"):
    predictors = model._predictors  # list per iteration of [TreePredictor]
    trees = [_node_arrays(p[0]) for p in predictors]
    base = model._baseline_prediction
    base = float(base.ravel()[0]) if hasattr(base, "ravel") else float(base)
    payload = {
        "model_version": "long-wait-official-hgb",
        "features": list(feature_names),
        "baseline": base,
        "platt": [float(platt[0]), float(platt[1])],
        "trees": trees,
    }
    with open(path, "w") as f:
        json.dump(payload, f, separators=(",", ":"))
    print(f"wrote {path}: {len(trees)} trees, baseline {base:.4f}")
    return payload
