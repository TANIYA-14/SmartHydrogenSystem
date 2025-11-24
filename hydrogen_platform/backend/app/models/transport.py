from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base
from datetime import datetime

class Vehicle(Base):
    __tablename__ = "vehicles"

    id = Column(Integer, primary_key=True, index=True)
    plate_number = Column(String, unique=True)
    type = Column(String) # Truck, Ship, Pipeline
    capacity_kg = Column(Float)
    status = Column(String, default="idle") # idle, in_transit, maintenance
    current_location = Column(String) # Lat,Lon string or Geohash

class Delivery(Base):
    __tablename__ = "deliveries"

    id = Column(Integer, primary_key=True, index=True)
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"))
    origin = Column(String)
    destination = Column(String)
    cargo_amount_kg = Column(Float)
    start_time = Column(DateTime, default=datetime.utcnow)
    end_time = Column(DateTime, nullable=True)
    status = Column(String, default="pending") # pending, in_progress, delivered
    
    route_data = Column(JSON) # Store optimized route points
    carbon_savings_kg = Column(Float)
    cost_usd = Column(Float)

    vehicle = relationship("Vehicle")
