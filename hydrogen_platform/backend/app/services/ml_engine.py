import pickle
import os
import pandas as pd
import numpy as np

MODEL_DIR = "app/../ml_models"

class MLEngine:
    def __init__(self):
        self.solar_model = self._load_model("solar_model.pkl")
        self.wind_model = self._load_model("wind_model.pkl")

    def _load_model(self, filename):
        path = os.path.join(MODEL_DIR, filename)
        if os.path.exists(path):
            with open(path, "rb") as f:
                return pickle.load(f)
        return None

    def predict_energy(self, hour: int, month: int):
        if not self.solar_model or not self.wind_model:
            return {"error": "Models not loaded"}
            
        X = pd.DataFrame({'hour': [hour], 'month': [month]})
        
        solar_pred = self.solar_model.predict(X)[0]
        wind_pred = self.wind_model.predict(X)[0]
        
        return {
            "solar_power_kw": max(0, float(solar_pred)),
            "wind_power_kw": max(0, float(wind_pred)),
            "total_power_kw": max(0, float(solar_pred + wind_pred))
        }
