import pandas as pd
import numpy as np
import lightgbm as lgb
import pickle
import os
from datetime import datetime, timedelta

MODEL_DIR = "backend/ml_models"
os.makedirs(MODEL_DIR, exist_ok=True)

def generate_synthetic_data(n_samples=1000):
    # Generate synthetic weather data
    dates = [datetime.now() - timedelta(hours=i) for i in range(n_samples)]
    df = pd.DataFrame({'timestamp': dates})
    df['hour'] = df['timestamp'].dt.hour
    df['month'] = df['timestamp'].dt.month
    
    # Solar: Peak at noon, zero at night
    df['solar_irradiance'] = np.maximum(0, np.sin((df['hour'] - 6) * np.pi / 12)) * 1000
    df['solar_irradiance'] += np.random.normal(0, 50, n_samples) # Noise
    df['solar_irradiance'] = df['solar_irradiance'].clip(lower=0)
    
    # Wind: Random walk with seasonality
    df['wind_speed'] = 5 + np.sin(df['hour'] * np.pi / 12) * 2 + np.random.normal(0, 1, n_samples)
    df['wind_speed'] = df['wind_speed'].clip(lower=0)
    
    # Target variables
    df['solar_power'] = df['solar_irradiance'] * 0.2 # 20% efficiency
    df['wind_power'] = 0.5 * 1.225 * (df['wind_speed'] ** 3) * 0.4 # Simplified wind power formula
    
    return df

def train_models():
    print("Generating synthetic data...")
    df = generate_synthetic_data()
    
    features = ['hour', 'month']
    
    # Train Solar Model
    print("Training Solar Model...")
    X = df[features]
    y_solar = df['solar_power']
    model_solar = lgb.LGBMRegressor()
    model_solar.fit(X, y_solar)
    
    with open(os.path.join(MODEL_DIR, "solar_model.pkl"), "wb") as f:
        pickle.dump(model_solar, f)
        
    # Train Wind Model
    print("Training Wind Model...")
    y_wind = df['wind_power']
    model_wind = lgb.LGBMRegressor()
    model_wind.fit(X, y_wind)
    
    with open(os.path.join(MODEL_DIR, "wind_model.pkl"), "wb") as f:
        pickle.dump(model_wind, f)
        
    print("Models trained and saved.")

if __name__ == "__main__":
    train_models()
