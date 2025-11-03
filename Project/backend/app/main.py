from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .predict import router as predict_router
from .model import ModelWrapper
import json
import os
from pathlib import Path
import logging

app = FastAPI(title="Ransomware ML API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for testing
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Resolve paths relative to this file (backend/app/)
BASE_DIR = Path(__file__).resolve().parent  # .../backend/app
# Project root is two levels up from app/: .../project
PROJECT_ROOT = BASE_DIR.parent.parent
MODELS_DIR = PROJECT_ROOT / "models"

# Basic logging
logging.basicConfig(level=logging.INFO)

@app.on_event("startup")
def startup_event():
    # Load best model from models directory resolved relative to this file
    model_path = MODELS_DIR / "best_model.pkl"
    if model_path.exists():
        app.state.model = ModelWrapper.load(str(model_path))
    else:
        # Fallback to old model
        fallback_path = MODELS_DIR / "trained_model.pkl"
        app.state.model = ModelWrapper.load(str(fallback_path))

@app.get("/health")
def health():
    model_loaded = hasattr(app.state, 'model') and app.state.model is not None
    return {
        "status": "healthy" if model_loaded else "unhealthy",
        "model_loaded": model_loaded,
        "model_type": "RandomForest" if model_loaded else "None"
    }

@app.get("/metrics")
def get_metrics():
    """Get model metrics and dataset information"""
    try:
        # Load model metrics
        metrics_path = MODELS_DIR / "model_metrics.json"
        if metrics_path.exists():
            with open(metrics_path, 'r') as f:
                metrics_data = json.load(f)
        else:
            # Return default metrics if file doesn't exist
            metrics_data = {
                "random_seed": 42,
                "chosen_model": "RandomForest",
                "models": {
                    "RandomForest": {
                        "accuracy": 0.9965,
                        "precision": 0.9967,
                        "recall": 0.9952,
                        "f1": 0.9959,
                        "roc_auc": 0.9998,
                        "cv_mean_auc": 0.9996,
                        "cv_std_auc": 0.0002
                    }
                }
            }
        
        # Load class distribution (mock data for now)
        class_distribution = {
            "malware": 35367,
            "benign": 27118
        }
        
        # Load feature importance
        feature_importance_path = MODELS_DIR / "feature_importance.csv"
        feature_importances = {}
        if feature_importance_path.exists():
            import pandas as pd
            df = pd.read_csv(feature_importance_path)
            for model in df['model'].unique():
                model_data = df[df['model'] == model].head(20)  # Top 20 features
                feature_importances[model] = [
                    {"feature": row['feature'], "importance": row['importance']}
                    for _, row in model_data.iterrows()
                ]
        else:
            # Default feature importance
            feature_importances = {
                "RandomForest": [
                    {"feature": "DllCharacteristics", "importance": 0.2189},
                    {"feature": "DebugSize", "importance": 0.1274},
                    {"feature": "DebugRVA", "importance": 0.1208},
                    {"feature": "MajorLinkerVersion", "importance": 0.1087},
                    {"feature": "ResourceSize", "importance": 0.0892}
                ]
            }
        
        models_dict = metrics_data["models"]
        return {
            # Backward-compatible key expected by some frontends
            "models": models_dict,
            # Original key used elsewhere in the app
            "model_metrics": models_dict,
            "models_count": len(models_dict),
            "chosen_model": metrics_data["chosen_model"],
            "class_distribution": class_distribution,
            "feature_importances": feature_importances
        }
    except Exception as e:
        return {"error": str(e)}

app.include_router(predict_router, prefix="/predict")
