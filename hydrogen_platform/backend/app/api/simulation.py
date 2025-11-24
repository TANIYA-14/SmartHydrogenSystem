from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.core.database import get_db
from app.models.simulation import Simulation, SimulationResult, StorageUnit
from app.services.simulation_engine import SimulationEngine
from typing import List
from pydantic import BaseModel
import math
import random


router = APIRouter()

class SimulationCreate(BaseModel):
    name: str
    config: dict

class SimulationResponse(BaseModel):
    id: int
    name: str
    status: str

@router.post("/start", response_model=SimulationResponse)
async def start_simulation(sim_data: SimulationCreate, db: AsyncSession = Depends(get_db)):
    new_sim = Simulation(name=sim_data.name, config=sim_data.config, status="running")
    db.add(new_sim)
    await db.commit()
    await db.refresh(new_sim)
    return new_sim

@router.post("/{sim_id}/step")
async def step_simulation(sim_id: int, energy_kw: float, db: AsyncSession = Depends(get_db)):
    engine = SimulationEngine(db)
    result = await engine.run_step(sim_id, energy_kw)
    
    # Update default storage (ID 1) for demo
    storage, anomaly = await engine.update_storage(1, result.hydrogen_produced_kg)
    
    return {"result": result, "storage": storage, "anomaly": anomaly}


@router.get("/storage", response_model=List[dict])
async def get_storage_status(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(StorageUnit))
    return result.scalars().all()

class ScenarioRequest(BaseModel):
    simulation_id: int
    hours: int
    base_energy_kw: float
    variability_pct: float = 0.1

@router.post("/run")
async def run_scenario(scenario: ScenarioRequest, db: AsyncSession = Depends(get_db)):
    engine = SimulationEngine(db)
    results = []
    
    for h in range(scenario.hours):
        # Simulate variable energy input (e.g. wind/solar fluctuation)
        variation = random.uniform(-scenario.variability_pct, scenario.variability_pct)
        energy_kw = scenario.base_energy_kw * (1 + variation)
        
        # Simulate daily temp cycle
        temp_c = 25 + 5 * math.sin((h - 12) * 3.14 / 12)
        
        step_result = await engine.run_step(scenario.simulation_id, energy_kw, temp_c)
        storage, anomaly = await engine.update_storage(1, step_result.hydrogen_produced_kg)
        
        results.append({
            "hour": h,
            "energy_kw": energy_kw,
            "produced_kg": step_result.hydrogen_produced_kg,
            "efficiency": step_result.efficiency,
            "storage_level": storage.current_level_kg,
            "pressure_bar": storage.pressure_bar,
            "temp_c": storage.temperature_c,
            "anomaly": anomaly
        })
        
    return {"scenario_results": results}

