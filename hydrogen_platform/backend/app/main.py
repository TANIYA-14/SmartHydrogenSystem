from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import engine, Base
import contextlib

@contextlib.asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield

app = FastAPI(
    title="Hydrogen Digital Twin Intelligence Platform",
    description="Backend API for Hydrogen Digital Twin System",
    version="1.0.0",
    lifespan=lifespan
)

origins = [
    "http://localhost:3000",
    "http://localhost",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from app.api import auth, simulation, ml, transport, admin, ml_advanced
app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(simulation.router, prefix="/simulation", tags=["simulation"])
app.include_router(ml.router, prefix="/ml", tags=["ml"])
app.include_router(ml_advanced.router, prefix="/predict", tags=["ml_advanced"])

app.include_router(transport.router, prefix="/transport", tags=["transport"])
app.include_router(admin.router, prefix="/admin", tags=["admin"])






@app.get("/")
async def root():
    return {"message": "Hydrogen Digital Twin API is running"}
