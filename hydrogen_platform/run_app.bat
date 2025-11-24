@echo off
echo ========================================
echo Hydrogen Platform - Final Startup
echo ========================================

echo Step 1: Ensuring Database is Running...
docker start hydrogen_db
timeout /t 5 /nobreak >nul

echo Step 2: Seeding Database...
cd backend
call venv\Scripts\activate
python -m app.seed_data

echo Step 3: Training ML Models...
python ml_models/train_models.py

echo Step 4: Starting Servers...
start "Hydrogen Backend" cmd /k "venv\Scripts\activate && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"
cd ..\frontend
start "Hydrogen Frontend" cmd /k "npm run dev"

echo.
echo ========================================
echo System Started!
echo Frontend: http://localhost:3000
echo Backend: http://localhost:8000
echo ========================================
pause
