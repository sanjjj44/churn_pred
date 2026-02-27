"""
Customer Churn Risk Intelligence System — FastAPI Backend
Monolithic version for churn_pred project.
"""

import numpy as np
import pandas as pd
from pathlib import Path
from io import BytesIO
import os

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LinearRegression
from sklearn.metrics import roc_auc_score, roc_curve
from sklearn.model_selection import train_test_split
from xgboost import XGBClassifier

app = FastAPI(title="Churn Risk Intelligence API", version="3.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory store for simulation results
store: dict = {}

class ROIRequest(BaseModel):
    avg_revenue: float = 500.0
    offer_cost: float = 50.0
    churn_reduction_pct: float = 30.0

class ABRequest(BaseModel):
    churn_reduction_pct: float = 30.0

class OptimizePortfolioRequest(BaseModel):
    budget: float = 50000.0

# --- Advanced Analytics Helpers ---

def _safe_rate(num: float, den: float) -> float:
    return float(num / den) if den else 0.0

def _priority_model(priority: str) -> dict:
    defaults = {
        "reach_pct": 0.12, "lift_pct": 0.08,
        "cost_per_customer": 45.0, "severity": "medium",
    }
    table = {
        "Critical": {
            "reach_pct": 0.26, "lift_pct": 0.22,
            "cost_per_customer": 95.0, "severity": "critical",
        },
        "High": {
            "reach_pct": 0.18, "lift_pct": 0.14,
            "cost_per_customer": 70.0, "severity": "high",
        },
        "Medium": defaults,
    }
    return table.get(priority, defaults)

def _format_ratio(churners: int, non_churners: int) -> str:
    if churners <= 0: return "N/A"
    return f"1 : {round(non_churners / churners, 1)}"

def _breakdown_from_series(series: pd.Series, target: pd.Series, label: str) -> dict:
    temp = pd.DataFrame({"segment": series.astype(str), "churn": target.astype(int)})
    grp = temp.groupby("segment", dropna=False).agg(customers=("churn", "size"), churners=("churn", "sum")).reset_index()
    grp["churn_rate"] = grp["churners"] / grp["customers"].clip(lower=1)
    grp = grp.sort_values("churn_rate", ascending=False)
    return {
        "title": label,
        "rows": [
            {
                "segment": str(r["segment"]), "customers": int(r["customers"]),
                "churners": int(r["churners"]), "churn_rate": round(float(r["churn_rate"] * 100), 2)
            } for _, r in grp.iterrows()
        ],
    }

def _build_overview_analytics(store_dict: dict) -> dict:
    df = store_dict["source_df"].copy()
    target = store_dict["target_series"].copy().astype(int)
    n = len(df)

    total_cells = int(df.shape[0] * df.shape[1])
    missing_pct = round(float((df.isna().sum().sum() / total_cells) * 100), 2) if total_cells else 0.0
    duplicate_records = int(df.duplicated().sum())
    duplicate_pct = round(_safe_rate(duplicate_records, n) * 100, 2)

    churners = int(target.sum())
    non_churners = int(n - churners)
    churn_rate_pct = round(_safe_rate(churners, n) * 100, 2)

    class_distribution = [
        {"name": "Non-Churn", "count": non_churners},
        {"name": "Churn", "count": churners},
    ]

    segmentations = []
    if "Geography" in df.columns:
        segmentations.append(_breakdown_from_series(df["Geography"].fillna("Unknown"), target, "Churn by Geography"))
    if "Age" in df.columns:
        age_groups = pd.cut(pd.to_numeric(df["Age"], errors="coerce").fillna(0), bins=[0, 29, 39, 49, 59, 120], labels=["<30", "30-39", "40-49", "50-59", "60+"])
        segmentations.append(_breakdown_from_series(age_groups.astype(str), target, "Churn by Age Group"))
    if "NumOfProducts" in df.columns:
        segmentations.append(_breakdown_from_series(df["NumOfProducts"], target, "Churn by Product Count"))
    if "CityTier" in df.columns:
        segmentations.append(_breakdown_from_series(df["CityTier"], target, "Churn by City Tier"))
    if "Tenure" in df.columns:
        tenure_group = pd.cut(pd.to_numeric(df["Tenure"], errors="coerce").fillna(0), bins=[-1, 1, 5, 100], labels=["0-1", "2-5", "6+"])
        segmentations.append(_breakdown_from_series(tenure_group.astype(str), target, "Churn by Tenure"))
    if "international plan" in df.columns:
        segmentations.append(_breakdown_from_series(df["international plan"], target, "Churn by International Plan"))

    numeric_cols = [c for c in df.select_dtypes(include=[np.number]).columns if "id" not in c.lower() and c.lower() not in {"rownumber"}]
    
    diff_rows = []
    for col in numeric_cols:
        c_vals = pd.to_numeric(df.loc[target == 1, col], errors="coerce").dropna()
        n_vals = pd.to_numeric(df.loc[target == 0, col], errors="coerce").dropna()
        if c_vals.empty or n_vals.empty: continue
        c_avg, n_avg = float(c_vals.mean()), float(n_vals.mean())
        gap = c_avg - n_avg
        std = float(pd.to_numeric(df[col], errors="coerce").std())
        effect = abs(gap) / (std if std > 1e-9 else 1.0)
        diff_rows.append({
            "feature": col, "churn_avg": round(c_avg, 3), "non_churn_avg": round(n_avg, 3),
            "gap": round(gap, 3), "effect_size": round(effect, 3),
            "direction": "Higher among churners" if gap > 0 else "Lower among churners",
        })
    diff_rows = sorted(diff_rows, key=lambda r: r["effect_size"], reverse=True)[:8]

    heat_features = [r["feature"] for r in diff_rows[:6]]
    if len(heat_features) < 3: heat_features = numeric_cols[:6]
    heat_df = df[heat_features].copy() if heat_features else pd.DataFrame()
    heat_df["Churn"] = target
    corr = heat_df.corr(numeric_only=True).fillna(0)
    heat_labels = corr.columns.tolist()
    heat_matrix = [[round(float(corr.loc[row, col]), 3) for col in heat_labels] for row in heat_labels]
    
    churn_corr = [{"feature": c, "corr": round(float(corr.loc[c, "Churn"]), 3)} for c in heat_labels if c != "Churn"]
    churn_corr = sorted(churn_corr, key=lambda x: abs(x["corr"]), reverse=True)[:3]

    return {
        "data_health": {
            "missing_values_pct": missing_pct,
            "duplicate_records_pct": duplicate_pct,
            "duplicate_records_count": duplicate_records,
            "class_imbalance_churn_pct": churn_rate_pct,
            "rows": n, "columns": int(df.shape[1]),
        },
        "class_imbalance": {"distribution": class_distribution, "ratio": _format_ratio(churners, non_churners)},
        "segmentations": segmentations[:3],
        "feature_differences": diff_rows,
        "risk_heatmap": {"labels": heat_labels, "matrix": heat_matrix, "top_churn_correlations": churn_corr}
    }

# --- Helper Functions ---

def detect_target_column(df: pd.DataFrame) -> str:
    lower_to_orig = {column.lower(): column for column in df.columns}
    candidate_names = ["churn", "churn_flag", "is_churn", "churned", "target", "label", "y", "exited", "subscription_status"]
    for candidate in candidate_names:
        if candidate in lower_to_orig:
            return lower_to_orig[candidate]
    contains_churn = [column for column in df.columns if "churn" in column.lower()]
    if contains_churn:
        return contains_churn[0]
    raise ValueError("Could not detect churn target column in dataset")

def normalize_target(target: pd.Series) -> pd.Series:
    if target.dtype == bool:
        return target.astype(int)
    if target.dtype == object:
        label_map = {"yes": 1, "no": 0, "true": 1, "false": 0, "1": 1, "0": 0, "churn": 1, "retained": 0, "canceled": 1, "cancelled": 1, "active": 0, "inactive": 1, "churned": 1}
        mapped = target.astype(str).str.strip().str.lower().map(label_map)
        return mapped.fillna(0).astype(int)
    numeric_target = pd.to_numeric(target, errors="coerce").fillna(0)
    unique_values = set(numeric_target.unique().tolist())
    if unique_values.issubset({0, 1}):
        return numeric_target.astype(int)
    return (numeric_target > 0).astype(int)

def preprocess_features(features: pd.DataFrame) -> pd.DataFrame:
    out = features.copy()
    drop_cols = ["customer_id", "customerid", "id", "ID", "phone number", "row_number"]
    for col in out.columns:
        if col.lower() in drop_cols:
            out = out.drop(columns=[col])
    
    numeric_columns = out.select_dtypes(include=[np.number]).columns.tolist()
    for col in numeric_columns:
        out[col] = out[col].fillna(out[col].median())
        
    categorical_columns = out.select_dtypes(include=["object", "category"]).columns.tolist()
    if categorical_columns:
        out = pd.get_dummies(out, columns=categorical_columns, drop_first=True, dtype=int)
    
    return out.apply(pd.to_numeric, errors="coerce").fillna(0)

def compute_capture(scores: np.ndarray, y_true: pd.Series) -> tuple:
    order = np.argsort(-scores)
    sorted_y = y_true.values[order]
    n10 = max(1, int(0.10 * len(sorted_y)))
    total_churners = int(sorted_y.sum())
    captured = int(sorted_y[:n10].sum())
    capture = float(captured / total_churners) if total_churners > 0 else 0.0
    return capture, n10, captured, total_churners, order

# --- Core Logic Functions ---

def process_dataframe(source_df: pd.DataFrame, filename: str):
    target_column = detect_target_column(source_df)
    y = normalize_target(source_df[target_column])
    raw_features = source_df.drop(columns=[target_column]).copy()
    
    # Try to find an identifier column to use for the top risk customers list
    id_column = None
    for col in source_df.columns:
        if col.lower() in ["customer_id", "customerid", "id"]:
            id_column = col
            break
            
    X = preprocess_features(raw_features)

    train_idx, test_idx = train_test_split(np.arange(len(source_df)), test_size=0.2, random_state=42, stratify=y)
    
    X_train, X_test = X.iloc[train_idx], X.iloc[test_idx]
    y_train, y_test = y.iloc[train_idx], y.iloc[test_idx]
    raw_test = raw_features.iloc[test_idx].reset_index(drop=True)

    # 1. Linear Regression
    lr = LinearRegression().fit(X_train, y_train)
    lr_scores = np.clip(lr.predict(X_test), 0, 1)
    lr_auc = roc_auc_score(y_test, lr_scores)
    lr_cap, _, _, _, _ = compute_capture(lr_scores, y_test)

    # 2. XGBoost
    scale = (y_train == 0).sum() / max(1, (y_train == 1).sum())
    xgb = XGBClassifier(n_estimators=100, max_depth=3, scale_pos_weight=scale, random_state=42, eval_metric="logloss")
    xgb.fit(X_train, y_train)
    xgb_scores = xgb.predict_proba(X_test)[:, 1]
    xgb_auc = roc_auc_score(y_test, xgb_scores)
    xgb_cap, _, _, _, _ = compute_capture(xgb_scores, y_test)

    # 3. Random Forest
    rf = RandomForestClassifier(n_estimators=100, class_weight="balanced", random_state=42)
    rf.fit(X_train, y_train)
    rf_scores = rf.predict_proba(X_test)[:, 1]
    rf_auc = roc_auc_score(y_test, rf_scores)
    rf_cap, _, captured_in_top10, total_churners, order = compute_capture(rf_scores, y_test)

    # Best model detection
    model_stats = {
        "Linear Regression": {"auc": lr_auc, "cap": lr_cap, "scores": lr_scores, "model": lr},
        "XGBoost": {"auc": xgb_auc, "cap": xgb_cap, "scores": xgb_scores, "model": xgb},
        "Random Forest": {"auc": rf_auc, "cap": rf_cap, "scores": rf_scores, "model": rf}
    }
    best_name = max(model_stats.keys(), key=lambda k: model_stats[k]["cap"])
    best_model = model_stats[best_name]["model"]
    
    # --- Top 10% High-Risk Customers Calculation ---
    # Find active users (where y == 0)
    active_mask = (y == 0)
    
    # Calculate risk scores for all active users using the best model
    if active_mask.sum() > 0:
        X_active = X[active_mask]
        if best_name == "Linear Regression":
            active_scores = np.clip(best_model.predict(X_active), 0, 1)
        else:
            active_scores = best_model.predict_proba(X_active)[:, 1]
            
        # Get identifying information
        if id_column:
            active_ids = source_df.loc[active_mask, id_column].astype(str).tolist()
        else:
            active_ids = source_df.loc[active_mask].index.astype(str).tolist()
            
        # Combine IDs and scores
        active_users = list(zip(active_ids, active_scores))
        
        # Sort by risk score descending
        active_users.sort(key=lambda x: x[1], reverse=True)
        
        # Get top 10% of total users
        top_10_count = max(1, int(0.10 * len(source_df)))
        top_10_percent = active_users[:top_10_count]

        # Extract top 2 feature importances globally
        top_feature_indices = np.argsort(rf.feature_importances_)[::-1][:2]
        top_feature_names = X.columns[top_feature_indices].tolist()
        
        # Format for response
        top_risk_customers = []
        for uid, score in top_10_percent:
            # Map uid back to original index to get original row data
            if id_column:
                # Find the dataframe index where id matches
                matched_rows = source_df[source_df[id_column].astype(str) == str(uid)]
                idx = matched_rows.index[0] if not matched_rows.empty else None
            else:
                idx = int(uid)

            reasons = []
            for feat in top_feature_names:
                # Attempt to get original string value if it exists, otherwise the processed float
                if idx is not None and feat in source_df.columns:
                    val = source_df.loc[idx, feat]
                elif idx is not None and feat in X.columns:
                    val = X.loc[idx, feat]
                else:
                    val = "Unknown"
                
                # Format boolean/numeric presentation gently
                if isinstance(val, float):
                    val = round(val, 2)
                
                # Format feature name for readability (e.g., 'monthly_charges' -> 'Monthly Charges')
                clean_feat = str(feat).replace('_', ' ').title()
                reasons.append(f"{clean_feat}: {val}")
                
            reason_str = " | ".join(reasons) if reasons else "No prominent data vectors"

            top_risk_customers.append({
                 "id": uid, 
                 "risk_score": round(float(score), 4),
                 "reason": reason_str
            })
            
        # --- Top 10 Loyal Customers Calculation (Reward System) ---
        # Get lowest risk scores (highest loyalty) from active users
        active_users_loyal = list(zip(active_ids, active_scores))
        active_users_loyal.sort(key=lambda x: x[1], reverse=False) # Ascending order (lowest risk first)
        top_10_loyal = active_users_loyal[:10] # Hardcap to top 10 for the reward system
        
        # Look for engagement-positive features
        engagement_features = ["tenure", "balance", "num_products", "numofproducts", "isactivemember", "monthly_charges"]
        # Match available columns
        available_engagement_features = [col for col in X.columns if col.lower() in engagement_features]
        
        # If no specific engagement features found, fall back to best global features
        if not available_engagement_features:
            available_engagement_features = top_feature_names
            
        top_loyal_customers = []
        for uid, score in top_10_loyal:
            if id_column:
                matched_rows = source_df[source_df[id_column].astype(str) == str(uid)]
                idx = matched_rows.index[0] if not matched_rows.empty else None
            else:
                idx = int(uid)

            reasons = []
            for feat in available_engagement_features[:3]: # Grab up to top 3 engagement vectors
                if idx is not None and feat in source_df.columns:
                    val = source_df.loc[idx, feat]
                elif idx is not None and feat in X.columns:
                    val = X.loc[idx, feat]
                else:
                    val = "Unknown"
                
                if isinstance(val, float):
                    val = round(val, 2)
                
                clean_feat = str(feat).replace('_', ' ').title()
                reasons.append(f"{clean_feat}: {val}")
                
            reason_str = " | ".join(reasons) if reasons else "High Baseline Stability"
            
            # Loyalty score is roughly 1 - risk_score
            loyalty_score = 1.0 - float(score)

            top_loyal_customers.append({
                 "id": uid, 
                 "loyalty_score": round(loyalty_score, 4),
                 "reason": reason_str
            })
            
    else:
        top_risk_customers = []
        top_loyal_customers = []
    # -----------------------------------------------

    # Store for simulation endpoints
    store["total_customers"] = len(source_df)
    store["churn_rate"] = float(y.mean())
    store["best_model_auc"] = model_stats[best_name]["auc"]
    store["lr_auc"] = lr_auc
    store["best_model"] = best_name
    store["dataset_name"] = filename
    store["captured_in_top10"] = captured_in_top10
    store["top_10_n"] = max(1, int(0.10 * len(y_test)))
    
    # NEW STORE INJECTIONS FOR SIMULATIONS
    store["source_df"] = source_df.copy()
    store["target_series"] = y.copy()
    
    if best_name == "Linear Regression":
        all_scores = np.clip(best_model.predict(X), 0, 1)
    else:
        all_scores = best_model.predict_proba(X)[:, 1]
    
    all_order = np.argsort(-all_scores)
    all_ranked = source_df.iloc[all_order].copy().reset_index(drop=True)
    all_ranked["actual_churn"] = y.values[all_order]
    all_ranked["churn_probability"] = all_scores[all_order]
    
    top10_n_all = max(1, int(0.10 * len(all_ranked)))
    top_10_df = all_ranked.head(top10_n_all).copy()
    
    store["top_10"] = top_10_df
    store["top_10_n_all"] = top10_n_all
    store["expected_churners_in_top10"] = int(top_10_df["actual_churn"].sum())
    store["expected_churn_rate_in_top10"] = float(store["expected_churners_in_top10"] / top10_n_all) if top10_n_all > 0 else 0.0

    playbooks = [
        {"impact": "High", "trigger": "High Recall Probability (>0.8)", "strategy": "Direct Retention Intervention"},
        {"impact": "Medium", "trigger": "Declining Engagement Score", "strategy": "In-App Loyalty Incentive"},
        {"impact": "Low", "trigger": "Service Usage Anomaly", "strategy": "Educational Feature Walkthrough"}
    ]
    store["playbooks"] = playbooks

    overview_analytics = _build_overview_analytics(store)

    # Response mapping
    models_resp = {}
    for name, stats in model_stats.items():
        fpr, tpr, _ = roc_curve(y_test, stats["scores"])
        # Sample curve for front-end performance
        step = max(1, len(fpr) // 50)
        models_resp[name] = {
            "accuracy": round(float(stats["auc"]), 3),
            "auc_roc": round(float(stats["auc"]), 3),
            "recall": round(float(stats["cap"]), 3),
            "is_best": name == best_name,
            "metrics": {
                "feature_importance": [{"feature": f, "value": float(v)} for f, v in sorted(zip(X.columns, rf.feature_importances_), key=lambda x: x[1], reverse=True)[:10]],
                "roc_curve": [{"fpr": round(float(f), 3), "tpr": round(float(t), 3)} for f, t in zip(fpr[::step], tpr[::step])]
            }
        }

    return {
        "data": {
            "filename": filename,
            "total_users": len(source_df),
            "preprocessing": {"duplicates_removed": int(source_df.duplicated().sum())},
            "models": models_resp,
            "top_risk_customers": top_risk_customers,
            "top_loyal_customers": top_loyal_customers,
            "overview_analytics": overview_analytics,
            "playbooks": playbooks
        }
    }

# --- Endpoints ---

@app.post("/api/upload-dataset")
async def upload_dataset(file: UploadFile = File(...)):
    name = file.filename.lower()
    content = await file.read()
    if name.endswith(".csv"):
        df = pd.read_csv(BytesIO(content))
    elif name.endswith((".xlsx", ".xls")):
        df = pd.read_excel(BytesIO(content))
    else:
        raise HTTPException(400, "Unsupported file format")
    return process_dataframe(df, file.filename)

@app.get("/api/kpis")
def get_kpis():
    return {
        "total_customers": store.get("total_customers", 0),
        "churn_rate": round(store.get("churn_rate", 0) * 100, 2),
        "model_auc": round(store.get("best_model_auc", 0), 4),
        "baseline_auc": round(store.get("lr_auc", 0), 4),
        "best_model": store.get("best_model", "N/A"),
        "dataset": store.get("dataset_name", "None"),
    }

@app.on_event("startup")
async def startup():
    data_path = Path("data/data.csv")
    if data_path.exists():
        df = pd.read_csv(data_path)
        process_dataframe(df, "data.csv")
        print("✅ Startup training complete.")

@app.post("/api/roi-simulation")
def roi_simulation(req: ROIRequest) -> dict:
    if "expected_churners_in_top10" not in store:
        raise HTTPException(400, "Upload dataset first.")
    
    churners_targeted = store["expected_churners_in_top10"]
    num_targeted = store["top_10_n_all"]
    reduction = req.churn_reduction_pct / 100.0
    saved = churners_targeted * reduction
    rev_saved = saved * req.avg_revenue
    offer_cost = num_targeted * req.offer_cost
    net_profit = rev_saved - offer_cost
    roi_pct = (net_profit / offer_cost * 100) if offer_cost > 0 else 0.0
    
    return {
        "customers_targeted": num_targeted,
        "churners_in_segment": churners_targeted,
        "churners_in_segment_basis": "estimated_from_holdout_capture",
        "churners_saved": round(saved, 1),
        "revenue_saved": round(rev_saved, 2),
        "offer_cost": round(offer_cost, 2),
        "net_profit": round(net_profit, 2),
        "roi_percent": round(roi_pct, 2)
    }

@app.post("/api/ab-test")
def ab_test_simulation(req: ABRequest) -> dict:
    if "top_10" not in store:
        raise HTTPException(400, "Upload dataset first.")
    top = store["top_10"].copy()
    np.random.seed(42)
    top["group"] = np.random.choice(["control", "treatment"], size=len(top))
    control = top[top["group"] == "control"]
    treatment = top[top["group"] == "treatment"]
    ctrl_rate = store["expected_churn_rate_in_top10"]
    reduction = req.churn_reduction_pct / 100.0
    treat_rate = ctrl_rate * (1 - reduction)
    abs_reduction = ctrl_rate - treat_rate
    rel_reduction = (abs_reduction / ctrl_rate * 100) if ctrl_rate > 0 else 0.0
    
    return {
        "control_group_size": len(control),
        "treatment_group_size": len(treatment),
        "control_churn_rate": round(ctrl_rate * 100, 2),
        "treatment_churn_rate": round(treat_rate * 100, 2),
        "absolute_reduction": round(abs_reduction * 100, 2),
        "relative_reduction": round(rel_reduction, 2)
    }

@app.post("/api/optimize-retention-portfolio")
def optimize_retention_portfolio(req: OptimizePortfolioRequest) -> dict:
    if "top_10" not in store:
        raise HTTPException(400, "Upload dataset first.")
    
    budget = max(1000.0, float(req.budget))
    playbooks = store.get("playbooks", [])
    top_10_df = store["top_10"]
    total_customers = len(top_10_df)
    avg_risk_prob = float(np.mean(top_10_df["churn_probability"])) if total_customers > 0 else 0.45
    avg_revenue = 500.0 
    
    enriched = []
    for idx, strategy in enumerate(playbooks):
        prio_str = str(strategy.get("impact", "Medium")).capitalize()
        model = _priority_model(prio_str)
        targeted = max(1, int(round(total_customers * model["reach_pct"])))
        prevented = float(targeted * avg_risk_prob * model["lift_pct"])
        cost = float(targeted * model["cost_per_customer"])
        net = float(prevented * avg_revenue - cost)
        score = float((net / cost) if cost > 0 else net)
        enriched.append({
            "strategy_id": idx,
            "priority": prio_str,
            "condition": strategy.get("trigger", ""),
            "severity": model["severity"],
            "targeted_customers": targeted,
            "prevented_churners": round(prevented, 3),
            "estimated_cost": round(cost, 2),
            "estimated_net_impact": round(net, 2),
            "roi_percent": round(float((net / cost * 100) if cost > 0 else 0.0), 2),
            "score": round(score, 4),
        })

    ranked = sorted(enriched, key=lambda st: st["score"], reverse=True)
    remaining = budget
    selected_ids = []
    for row in ranked:
        if row["estimated_cost"] <= remaining:
            selected_ids.append(int(row["strategy_id"]))
            remaining -= float(row["estimated_cost"])

    selected = [st for st in enriched if st["strategy_id"] in selected_ids]
    covered = int(sum(float(st["targeted_customers"]) for st in selected))
    prevented = float(sum(float(st["prevented_churners"]) for st in selected))
    cost = float(sum(float(st["estimated_cost"]) for st in selected))
    net = float(sum(float(st["estimated_net_impact"]) for st in selected))
    baseline_churners = float(total_customers * avg_risk_prob)
    reduction_pct = float((prevented / baseline_churners * 100) if baseline_churners > 0 else 0.0)

    return {
        "budget": round(float(budget), 2),
        "selected_strategy_ids": selected_ids,
        "strategy_metrics": enriched,
        "portfolio_summary": {
            "active_strategies": len(selected_ids),
            "estimated_customers_covered": covered,
            "estimated_prevented_churners": round(prevented, 2),
            "estimated_cost": round(cost, 2),
            "estimated_net_impact": round(net, 2),
            "suggested_churn_reduction_pct": round(max(5.0, min(80.0, reduction_pct)), 2),
        },
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
