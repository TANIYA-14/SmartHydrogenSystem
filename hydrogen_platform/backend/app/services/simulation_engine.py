import asyncio
import random
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.simulation import Simulation, SimulationResult, StorageUnit
from datetime import datetime

import asyncio
import random
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.simulation import Simulation, SimulationResult, StorageUnit
from app.services.energy_forecasting import AdvancedMLEngine
from app.services.anomaly_detection import AnomalyDetector
from datetime import datetime

class SimulationEngine:
    def __init__(self, db: AsyncSession):
        self.db = db
        self.ml_engine = AdvancedMLEngine()
        self.anomaly_detector = AnomalyDetector()

    async def run_step(self, simulation_id: int, energy_input_kw: float, temp_c: float = 25.0):
        # 1. Electrolyzer Efficiency (ML Model)
        # Assuming 80% load factor for demo if not provided
        efficiency = self.ml_engine.predict_electrolyzer_efficiency(load_pct=80, temp_c=temp_c)
        
        # 2. Hydrogen Production (Physics)
        # Energy (kWh) = Power (kW) * Time (h) -> For 1 step (e.g. 1 hour)
        # H2 (kg) = Energy (kWh) * Efficiency / HHV (39.4 kWh/kg) or LHV (33.3 kWh/kg)
        # Using LHV for production estimation
        energy_per_kg_h2 = 33.33
        hydrogen_produced = (energy_input_kw * efficiency) / energy_per_kg_h2
        
        result = SimulationResult(
            simulation_id=simulation_id,
            timestamp=datetime.utcnow(),
            hydrogen_produced_kg=hydrogen_produced,
            energy_consumed_kwh=energy_input_kw,
            efficiency=efficiency
        )
        self.db.add(result)
        await self.db.commit()
        return result

    async def update_storage(self, storage_id: int, hydrogen_in: float):
        storage = await self.db.get(StorageUnit, storage_id)
        if storage:
            # 3. Mass Balance
            storage.current_level_kg += hydrogen_in
            if storage.current_level_kg > storage.capacity_kg:
                storage.current_level_kg = storage.capacity_kg # Venting/Safety valve
            
            # 4. Ideal Gas Law Approximation for Pressure
            # PV = nRT -> P = nRT/V
            # P (bar) proportional to Mass (kg) * Temp (K)
            # Simplified: P_new = P_rated * (Mass_curr / Mass_rated) * (T_curr / T_rated)
            
            # Simulate Temp change (Heat of compression + Ambient)
            ambient_temp = 20 + random.uniform(-2, 2)
            # Simple thermal mass model: T_new = 0.9*T_old + 0.1*Ambient + Heat_compression
            heat_compression = 0.5 if hydrogen_in > 0 else -0.1
            storage.temperature_c = 0.9 * storage.temperature_c + 0.1 * ambient_temp + heat_compression
            
            # Calculate Pressure
            # Assuming linear relation for demo + temp effect
            temp_factor = (storage.temperature_c + 273.15) / (25 + 273.15)
            storage.pressure_bar = (storage.current_level_kg / storage.capacity_kg) * 350 * temp_factor # 350 bar rated
            
            # 5. Anomaly Detection
            anomaly = self.anomaly_detector.detect_anomaly(storage.pressure_bar, storage.temperature_c)
            
            if anomaly["is_anomaly"]:
                storage.status = "critical"
            elif storage.pressure_bar > 300 or storage.temperature_c > 40:
                storage.status = "warning"
            else:
                storage.status = "normal"
                
            await self.db.commit()
            return storage, anomaly
        return None, None

