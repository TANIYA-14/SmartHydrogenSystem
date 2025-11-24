import numpy as np
from sklearn.ensemble import IsolationForest
import pickle
import os

MODEL_DIR = "app/../ml_models"
ANOMALY_MODEL_PATH = os.path.join(MODEL_DIR, "anomaly_model.pkl")

class AnomalyDetector:
    def __init__(self):
        self.model = self._load_or_train_model()

    def _load_or_train_model(self):
        if os.path.exists(ANOMALY_MODEL_PATH):
            with open(ANOMALY_MODEL_PATH, "rb") as f:
                return pickle.load(f)
        
        # Train initial model on "normal" synthetic data if not exists
        print("Training initial Anomaly Detection model...")
        # Normal operating conditions: Pressure 350-700 bar, Temp 20-40 C
        n_samples = 1000
        pressure = np.random.normal(500, 50, n_samples)
        temp = np.random.normal(30, 5, n_samples)
        X = np.column_stack((pressure, temp))
        
        model = IsolationForest(contamination=0.05, random_state=42)
        model.fit(X)
        
        os.makedirs(MODEL_DIR, exist_ok=True)
        with open(ANOMALY_MODEL_PATH, "wb") as f:
            pickle.dump(model, f)
            
        return model

    def detect_anomaly(self, pressure: float, temperature: float):
        """
        Returns:
            -1 for anomaly
             1 for normal
        """
        X = np.array([[pressure, temperature]])
        prediction = self.model.predict(X)[0]
        score = self.model.score_samples(X)[0]
        
        return {
            "is_anomaly": bool(prediction == -1),
            "anomaly_score": float(score),
            "status": "CRITICAL" if prediction == -1 else "NORMAL"
        }
