from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base
from datetime import datetime

class Simulation(Base):
    __tablename__ = "simulations"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    status = Column(String, default="stopped")  # running, stopped, completed
    start_time = Column(DateTime, default=datetime.utcnow)
    end_time = Column(DateTime, nullable=True)
    config = Column(JSON)  # Store simulation parameters
    
    results = relationship("SimulationResult", back_populates="simulation")

class SimulationResult(Base):
    __tablename__ = "simulation_results"

    id = Column(Integer, primary_key=True, index=True)
    simulation_id = Column(Integer, ForeignKey("simulations.id"))
    timestamp = Column(DateTime, default=datetime.utcnow)
    hydrogen_produced_kg = Column(Float)
    energy_consumed_kwh = Column(Float)
    efficiency = Column(Float)
    
    simulation = relationship("Simulation", back_populates="results")

class StorageUnit(Base):
    __tablename__ = "storage_units"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    capacity_kg = Column(Float)
    current_level_kg = Column(Float)
    pressure_bar = Column(Float)
    temperature_c = Column(Float)
    status = Column(String, default="normal") # normal, warning, critical
    location = Column(String)
