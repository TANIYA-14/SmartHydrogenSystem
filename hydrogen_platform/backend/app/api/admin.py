from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.core.database import get_db
from app.models.users import User, UserRole
from app.schemas.users import UserResponse
from typing import List

router = APIRouter()

@router.get("/users", response_model=List[UserResponse])
async def get_all_users(db: AsyncSession = Depends(get_db)):
    """Admin endpoint to get all users"""
    result = await db.execute(select(User))
    users = result.scalars().all()
    return users

@router.delete("/users/{user_id}")
async def delete_user(user_id: int, db: AsyncSession = Depends(get_db)):
    """Admin endpoint to delete a user"""
    user = await db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.core.database import get_db
from app.models.users import User, UserRole
from app.schemas.users import UserResponse
from typing import List
from app.api.dependencies.auth import get_current_admin_user

router = APIRouter()

@router.get("/users", response_model=List[UserResponse])
async def get_all_users(db: AsyncSession = Depends(get_db)):
    """Admin endpoint to get all users"""
    result = await db.execute(select(User))
    users = result.scalars().all()
    return users

@router.delete("/users/{user_id}")
async def delete_user(user_id: int, db: AsyncSession = Depends(get_db)):
    """Admin endpoint to delete a user"""
    user = await db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    await db.delete(user)
    await db.commit()
    return {"message": "User deleted successfully"}

@router.put("/users/{user_id}/role")
async def update_user_role(user_id: int, role: str, db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_admin_user)):
    """Admin endpoint to update user role"""
    user = await db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.role = role
    await db.commit()
    return {"message": "User role updated"}

@router.get("/health")
async def system_health(db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_admin_user)):
    # Mock system health metrics
    return {
        "status": "healthy",
        "database": "connected",
        "cpu_usage_pct": 12.5,
        "memory_usage_pct": 45.2,
        "active_simulations": 1,
        "anomalies_detected_24h": 3
    }

@router.get("/models/performance")
async def model_performance(current_user: User = Depends(get_current_admin_user)):
    # Mock model performance metrics (would typically come from a tracking DB or MLflow)
    return {
        "solar_model": {"mae": 12.5, "r2": 0.89, "last_trained": "2024-05-20"},
        "wind_model": {"mae": 8.2, "r2": 0.85, "last_trained": "2024-05-20"},
        "electrolyzer_model": {"mae": 0.02, "r2": 0.95, "last_trained": "2024-05-20"},
        "anomaly_detection": {"precision": 0.92, "recall": 0.88}
    }
