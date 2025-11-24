import pandas as pd
import numpy as np
import lightgbm as lgb
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error
from sklearn.linear_model import LinearRegression
import pickle
import os
from datetime import datetime, timedelta

MODEL_DIR = "backend/ml_models"
os.makedirs(MODEL_DIR, exist_ok=True)

def generate_weather_data(n_days=365):
    """Generates synthetic weather data with seasonality and daily cycles."""
    dates = pd.date_range(start="2024-01-01", periods=n_days * 24, freq="H")
    df = pd.DataFrame({'timestamp': dates})
    
    # Time features
    df['hour'] = df['timestamp'].dt.hour
    df['month'] = df['timestamp'].dt.month
    df['day_of_year'] = df['timestamp'].dt.dayofyear
    
    # Temperature (Seasonality + Daily Cycle + Noise)
    df['temperature'] = 15 + 10 * np.sin((df['day_of_year'] - 100) * 2 * np.pi / 365) # Seasonal
    df['temperature'] += 5 * np.sin((df['hour'] - 14) * 2 * np.pi / 24) # Daily peak at 2PM
    df['temperature'] += np.random.normal(0, 2, len(df)) # Noise
    
    # Solar Irradiance (Zero at night, peak at noon, seasonal variation)
    solar_potential = np.maximum(0, np.sin((df['hour'] - 6) * np.pi / 12))
    seasonal_factor = 0.5 + 0.5 * np.sin((df['day_of_year'] - 80) * 2 * np.pi / 365) # Peak in summer
    df['irradiance'] = solar_potential * seasonal_factor * 1000
    df['irradiance'] *= np.random.uniform(0.8, 1.0, len(df)) # Cloud cover noise
    df['irradiance'] = df['irradiance'].clip(lower=0)
    
    # Wind Speed (Random walk + daily cycle)
    df['wind_speed'] = 5 + 2 * np.sin((df['hour'] - 15) * 2 * np.pi / 24)
    df['wind_speed'] += np.random.normal(0, 1.5, len(df))
    df['wind_speed'] = df['wind_speed'].clip(lower=0)
    
    return df

def train_energy_models():
    print("Generating synthetic weather data...")
    df = generate_weather_data(n_days=365)
    
    # Feature Engineering
    df['temp_lag_1'] = df['temperature'].shift(1)
    df['wind_lag_1'] = df['wind_speed'].shift(1)
    df = df.dropna()
    
    features = ['hour', 'month', 'temperature', 'wind_speed', 'irradiance', 'temp_lag_1', 'wind_lag_1']
    
    # Targets
    # Solar Power: Efficiency * Area * Irradiance
    df['solar_power'] = 0.18 * 50 * df['irradiance'] / 1000 # kW (approx 50m2 panels)
    
    # Wind Power: 0.5 * rho * A * v^3 * Cp
    # Simplified: k * v^3
    df['wind_power'] = 0.002 * (df['wind_speed'] ** 3) # kW
    df['wind_power'] = df['wind_power'].clip(upper=100) # Max capacity
    
    X = df[features]
    y_solar = df['solar_power']
    y_wind = df['wind_power']
    
    # Train Solar Model
    print("Training Solar LightGBM Model...")
    model_solar = lgb.LGBMRegressor(n_estimators=100, learning_rate=0.1)
    model_solar.fit(X, y_solar)
    
    # Train Wind Model
    print("Training Wind LightGBM Model...")
    model_wind = lgb.LGBMRegressor(n_estimators=100, learning_rate=0.1)
    model_wind.fit(X, y_wind)
    
    # Save Models
    with open(os.path.join(MODEL_DIR, "solar_model_v2.pkl"), "wb") as f:
        pickle.dump(model_solar, f)
    with open(os.path.join(MODEL_DIR, "wind_model_v2.pkl"), "wb") as f:
        pickle.dump(model_wind, f)
        
    print(f"Solar MAE: {mean_absolute_error(y_solar, model_solar.predict(X)):.2f}")
    print(f"Wind MAE: {mean_absolute_error(y_wind, model_wind.predict(X)):.2f}")

def train_electrolyzer_model():
    print("Generating Electrolyzer data...")
    # Synthetic data: Efficiency vs Load and Temperature
    # Efficiency drops at very low load and very high load
    # Efficiency improves slightly with temperature up to a point
    
    n_samples = 1000
    load_pct = np.random.uniform(10, 100, n_samples) # 10% to 100% load
    temp_c = np.random.uniform(20, 80, n_samples) # Operating temp
    
    # Base efficiency curve (inverted parabola)
    efficiency = 0.75 - 0.0001 * (load_pct - 60)**2 
    
    # Temperature effect (+0.1% per degree above 20, max +5%)
    temp_effect = np.minimum(0.05, (temp_c - 20) * 0.001)
    efficiency += temp_effect
    
    # Noise
    efficiency += np.random.normal(0, 0.005, n_samples)
    
    X = pd.DataFrame({'load_pct': load_pct, 'temp_c': temp_c})
    y = efficiency
    
    print("Training Electrolyzer Efficiency Model...")
    model = lgb.LGBMRegressor(n_estimators=50)
    model.fit(X, y)
    
    with open(os.path.join(MODEL_DIR, "electrolyzer_model.pkl"), "wb") as f:
        pickle.dump(model, f)
        
    print(f"Electrolyzer Model MAE: {mean_absolute_error(y, model.predict(X)):.4f}")

if __name__ == "__main__":
    train_energy_models()
    train_electrolyzer_model()
