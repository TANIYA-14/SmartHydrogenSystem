@echo off
echo ========================================
echo Hydrogen Platform - Local Startup
echo ========================================
echo.

echo Step 1: Starting PostgreSQL Database (Docker)...
docker run -d --name hydrogen_db -e POSTGRES_USER=hydrogen_user -e POSTGRES_PASSWORD=hydrogen_pass -e POSTGRES_DB=hydrogen_db -p 5432:5432 timescale/timescaledb:latest-pg14 2>nul
if errorlevel 1 (
    echo Database container already exists, starting it...
    docker start hydrogen_db
)
timeout /t 5 /nobreak >nul

echo Step 2: Installing Backend Dependencies...
cd backend
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)

echo Activating virtual environment and installing packages...
call venv\Scripts\activate
pip install -r requirements.txt --quiet

echo Step 3: Creating .env file...
(
echo DATABASE_URL=postgresql+asyncpg://hydrogen_user:hydrogen_pass@localhost:5432/hydrogen_db
echo SECRET_KEY=supersecretkey
echo ALGORITHM=HS256
echo ACCESS_TOKEN_EXPIRE_MINUTES=30
) > .env

echo Step 4: Seeding Database...
python -m app.seed_data

echo Step 5: Training ML Models...
python ml_models/train_models.py

echo.
echo ========================================
echo Backend Setup Complete!
echo ========================================
echo.
echo To start the backend server, run:
echo   cd backend
echo   venv\Scripts\activate
echo   uvicorn app.main:app --reload
echo.
echo To start the frontend (in a new terminal):
echo   cd frontend
echo   npm install
echo   npm run dev
echo.
echo Then access: http://localhost:3000
echo Login: admin@hydrogen.com / admin123
echo ========================================
echo Setup Complete.

