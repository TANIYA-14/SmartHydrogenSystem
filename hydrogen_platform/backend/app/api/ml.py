from fastapi import APIRouter, HTTPException
from app.services.ml_engine import MLEngine
from pydantic import BaseModel

router = APIRouter()
ml_engine = MLEngine()

class PredictionRequest(BaseModel):
    hour: int
    month: int

@router.post("/predict")
async def predict_energy(request: PredictionRequest):
    try:
        result = ml_engine.predict_energy(request.hour, request.month)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
