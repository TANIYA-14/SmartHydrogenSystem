import pickle
import os
import pandas as pd
import numpy as np

MODEL_DIR = "app/../ml_models"

class AdvancedMLEngine:
    def __init__(self):
        self.solar_model = self._load_model("solar_model_v2.pkl")
        self.wind_model = self._load_model("wind_model_v2.pkl")
        self.electrolyzer_model = self._load_model("electrolyzer_model.pkl")

    def _load_model(self, filename):
        path = os.path.join(MODEL_DIR, filename)
        if os.path.exists(path):
            with open(path, "rb") as f:
                return pickle.load(f)
        return None

    def predict_energy(self, hour: int, month: int, temperature: float, wind_speed: float, irradiance: float):
        if not self.solar_model or not self.wind_model:
            return {"error": "Energy models not loaded"}
            
        # Create feature dataframe matching training columns
        # Note: Lags are set to current values for simplified single-point inference
        features = pd.DataFrame({
            'hour': [hour],
            'month': [month],
            'temperature': [temperature],
            'wind_speed': [wind_speed],
            'irradiance': [irradiance],
            'temp_lag_1': [temperature], # Simplified assumption
            'wind_lag_1': [wind_speed]   # Simplified assumption
        })
        
        solar_pred = self.solar_model.predict(features)[0]
        wind_pred = self.wind_model.predict(features)[0]
        
        return {
            "solar_power_kw": max(0, float(solar_pred)),
            "wind_power_kw": max(0, float(wind_pred)),
            "total_power_kw": max(0, float(solar_pred + wind_pred))
        }

    def predict_electrolyzer_efficiency(self, load_pct: float, temp_c: float):
        if not self.electrolyzer_model:
            return 0.75 # Default fallback
            
        features = pd.DataFrame({
            'load_pct': [load_pct],
            'temp_c': [temp_c]
        })
        
        efficiency = self.electrolyzer_model.predict(features)[0]
        return float(efficiency)
