"""
Seed script to populate the database with demo data
Run with: python -m app.seed_data
"""
import asyncio
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import AsyncSessionLocal, engine, Base
from app.core.security import get_password_hash
from app.models.users import User, UserRole
from app.models.simulation import StorageUnit, Simulation
from app.models.transport import Vehicle

async def seed_database():
    # Create tables
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    
    async with AsyncSessionLocal() as session:
        # Create demo users
        admin_user = User(
            email="admin@hydrogen.com",
            hashed_password=get_password_hash("admin123"),
            full_name="Admin User",
            role=UserRole.ADMIN,
            is_active=True
        )
        
        regular_user = User(
            email="user@hydrogen.com",
            hashed_password=get_password_hash("user123"),
            full_name="Regular User",
            role=UserRole.USER,
            is_active=True
        )
        
        viewer_user = User(
            email="viewer@hydrogen.com",
            hashed_password=get_password_hash("viewer123"),
            full_name="Viewer User",
            role=UserRole.VIEWER,
            is_active=True
        )
        
        session.add_all([admin_user, regular_user, viewer_user])
        
        # Create storage units
        storage1 = StorageUnit(
            name="Storage Unit Alpha",
            capacity_kg=10000,
            current_level_kg=3500,
            pressure_bar=350,
            temperature_c=25,
            status="normal",
            location="Plant A"
        )
        
        storage2 = StorageUnit(
            name="Storage Unit Beta",
            capacity_kg=5000,
            current_level_kg=4200,
            pressure_bar=620,
            temperature_c=32,
            status="warning",
            location="Plant B"
        )
        
        session.add_all([storage1, storage2])
        
        # Create vehicles
        vehicle1 = Vehicle(
            plate_number="H2-TRUCK-001",
            type="Truck",
            capacity_kg=1000,
            status="idle",
            current_location="40.7128,-74.0060"
        )
        
        vehicle2 = Vehicle(
            plate_number="H2-TRUCK-002",
            type="Truck",
            capacity_kg=1500,
            status="in_transit",
            current_location="34.0522,-118.2437"
        )
        
        session.add_all([vehicle1, vehicle2])
        
        await session.commit()
        
    print("✅ Database seeded successfully!")
    print("\nDemo Credentials:")
    print("Admin: admin@hydrogen.com / admin123")
    print("User: user@hydrogen.com / user123")
    print("Viewer: viewer@hydrogen.com / viewer123")

if __name__ == "__main__":
    asyncio.run(seed_database())
