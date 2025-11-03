import joblib
import numpy as np
from pathlib import Path
from typing import Any, Optional, Tuple
from sklearn.preprocessing import StandardScaler


class ModelWrapper:
    def __init__(self, model: Any, scaler: Optional[StandardScaler] = None):
        self.model = model
        self.scaler = scaler

    def predict(self, X):
        """Make predictions without probabilities"""
        if self.scaler is not None:
            X_scaled = self.scaler.transform(X)
        else:
            X_scaled = X
        return self.model.predict(X_scaled)

    def predict_with_probability(self, X) -> Tuple[np.ndarray, np.ndarray]:
        """Make predictions with probability scores"""
        if self.scaler is not None:
            X_scaled = self.scaler.transform(X)
        else:
            X_scaled = X
        
        # Get predictions
        predictions = self.model.predict(X_scaled)
        
        # Get probabilities
        if hasattr(self.model, 'predict_proba'):
            probabilities = self.model.predict_proba(X_scaled)[:, 1]  # Probability of positive class
        else:
            # Fallback for models without predict_proba
            probabilities = np.ones_like(predictions) * 0.5
        
        return predictions, probabilities

    @staticmethod
    def load(path: str) -> Optional['ModelWrapper']:
        p = Path(path)
        if not p.exists():
            return None
        
        model = joblib.load(p)
        
        # Try to load scaler
        scaler_path = Path("../models/scaler.pkl")
        scaler = None
        if scaler_path.exists():
            scaler = joblib.load(scaler_path)
        
        return ModelWrapper(model, scaler)
