from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.core.database import get_db
from app.models.transport import Vehicle, Delivery
from app.services.transport_optimizer import TransportOptimizer
from pydantic import BaseModel
from typing import List

router = APIRouter()
optimizer = TransportOptimizer()

class DeliveryCreate(BaseModel):
    vehicle_id: int
    origin: str
    destination: str
    cargo_amount_kg: float

class VehicleCreate(BaseModel):
    plate_number: str
    type: str
    capacity_kg: float
    current_location: str

@router.post("/vehicles", response_model=dict)
async def create_vehicle(vehicle: VehicleCreate, db: AsyncSession = Depends(get_db)):
    new_vehicle = Vehicle(**vehicle.dict())
    db.add(new_vehicle)
    await db.commit()
    await db.refresh(new_vehicle)
        origin=data.origin,
        destination=data.destination,
        cargo_amount_kg=data.cargo_amount_kg,
        route_data=optimization["route_points"],
        carbon_savings_kg=optimization["carbon_savings_kg"],
        cost_usd=optimization["cost_usd"],
        status="pending"
    )
    db.add(new_delivery)
    await db.commit()
    await db.refresh(new_delivery)
    return {"id": new_delivery.id, "status": "created", "optimization": optimization}
