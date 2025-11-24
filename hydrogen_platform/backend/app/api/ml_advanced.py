from fastapi import APIRouter, HTTPException
from app.services.energy_forecasting import AdvancedMLEngine
from pydantic import BaseModel

router = APIRouter()
ml_engine = AdvancedMLEngine()

class EnergyPredictionRequest(BaseModel):
    hour: int
    month: int
    temperature: float
    wind_speed: float
    irradiance: float

class ElectrolyzerPredictionRequest(BaseModel):
    load_pct: float
    temp_c: float

@router.post("/energy")
async def predict_energy(request: EnergyPredictionRequest):
    try:
        result = ml_engine.predict_energy(
            request.hour, request.month, request.temperature, 
            request.wind_speed, request.irradiance
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/electrolyzer-efficiency")
async def predict_efficiency(request: ElectrolyzerPredictionRequest):
    try:
        efficiency = ml_engine.predict_electrolyzer_efficiency(request.load_pct, request.temp_c)
        return {"efficiency": efficiency}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
