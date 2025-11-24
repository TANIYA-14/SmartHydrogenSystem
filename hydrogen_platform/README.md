# Hydrogen Digital Twin Intelligence Platform

A comprehensive, AI-powered platform for managing Green Hydrogen production, storage, and logistics.

## 🚀 Features

*   **Digital Twin Simulation**: Physics-based modeling of Electrolyzers and Storage Tanks (Mass Balance, Thermodynamics).
*   **AI Forecasting**: LightGBM models for Solar/Wind energy prediction and Electrolyzer Efficiency.
*   **Anomaly Detection**: Isolation Forest engine for real-time safety monitoring (Pressure/Temp).
*   **Transport Optimization**: Capacity-based routing with Carbon & Cost estimation.
*   **Interactive Dashboard**: React-based UI with real-time charts, maps, and KPI monitoring.
*   **Admin Control**: RBAC, System Health Monitoring, and ML Performance tracking.

## 🛠️ Tech Stack

*   **Backend**: FastAPI, SQLAlchemy (Async), PostgreSQL/TimescaleDB, LightGBM, Scikit-Learn.
*   **Frontend**: React, Vite, TailwindCSS, Recharts, Lucide Icons.
*   **Infrastructure**: Docker, Docker Compose.

## 🏁 Quick Start (Local No-Docker Mode)

1.  **Run Setup Script**:
    ```bat
    start_local.bat
    ```
    This sets up the database, installs dependencies, seeds data, and trains ML models.

2.  **Start Backend**:
    ```bat
    start_backend.bat
    ```
    API will run at `http://localhost:8000`.

3.  **Start Frontend**:
    ```bat
    start_frontend.bat
    ```
    UI will run at `http://localhost:3000`.

4.  **Login**:
    *   **Admin**: `admin@hydrogen.com` / `admin123`
    *   **User**: `user@hydrogen.com` / `user123`

## 🐳 Docker Deployment

To run the entire stack in containers:

```bash
docker-compose up --build -d
```

## 🧪 Running Diagnostics

To verify system health and API connectivity:

```bash
python run_diagnostics.py
```

## 📂 Project Structure

*   `backend/`: FastAPI application & ML models.
*   `frontend/`: React application.
*   `docker-compose.yml`: Container orchestration.
*   `run_diagnostics.py`: End-to-end test script.
