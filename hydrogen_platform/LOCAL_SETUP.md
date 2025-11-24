# Local Setup Instructions (Without Docker)

## Prerequisites

Before running locally, ensure you have:
- ✅ Python 3.11+
- ✅ Node.js 18+
- ✅ PostgreSQL 14+ (or TimescaleDB)

---

## Step 1: Setup PostgreSQL Database

### Option A: Install PostgreSQL Locally

1. Download and install PostgreSQL from https://www.postgresql.org/download/
2. Create database and user:

```sql
CREATE USER hydrogen_user WITH PASSWORD 'hydrogen_pass';
CREATE DATABASE hydrogen_db OWNER hydrogen_user;
GRANT ALL PRIVILEGES ON DATABASE hydrogen_db TO hydrogen_user;
```

### Option B: Use Docker for Database Only

```bash
docker run -d \
  --name hydrogen_db \
  -e POSTGRES_USER=hydrogen_user \
  -e POSTGRES_PASSWORD=hydrogen_pass \
  -e POSTGRES_DB=hydrogen_db \
  -p 5432:5432 \
  timescale/timescaledb:latest-pg14
```

---

## Step 2: Setup Backend

```bash
cd d:\antgravity\hydrogen_platform\backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
echo DATABASE_URL=postgresql+asyncpg://hydrogen_user:hydrogen_pass@localhost:5432/hydrogen_db > .env
echo SECRET_KEY=supersecretkey >> .env
echo ALGORITHM=HS256 >> .env
echo ACCESS_TOKEN_EXPIRE_MINUTES=30 >> .env

# Seed database
python -m app.seed_data

# Train ML models
python ml_models/train_models.py

# Run backend server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: **http://localhost:8000**

---

## Step 3: Setup Frontend

Open a **NEW terminal** and run:

```bash
cd d:\antgravity\hydrogen_platform\frontend

# Install dependencies
npm install

# Create .env file
echo VITE_API_URL=http://localhost:8000 > .env

# Run frontend dev server
npm run dev
```

Frontend will be available at: **http://localhost:3000**

---

## Step 4: Access Application

1. Open browser: http://localhost:3000
2. Login with demo credentials:
   - Email: `admin@hydrogen.com`
   - Password: `admin123`

---

## Verification

### Check Backend
- API Docs: http://localhost:8000/docs
- Health Check: http://localhost:8000

### Check Frontend
- Should see login page at http://localhost:3000
- No console errors

### Check Database
```bash
# Connect to database
psql -U hydrogen_user -d hydrogen_db

# Check tables
\dt

# Should see: users, simulations, simulation_results, storage_units, vehicles, deliveries
```

---

## Troubleshooting

### Backend won't start
- Check if PostgreSQL is running: `psql -U hydrogen_user -d hydrogen_db`
- Verify DATABASE_URL in .env
- Check port 8000 is not in use: `netstat -ano | findstr :8000`

### Frontend won't start
- Make sure npm install completed successfully
- Check node_modules folder exists
- Verify port 3000 is not in use: `netstat -ano | findstr :3000`

### Database connection errors
- Ensure PostgreSQL is running
- Verify credentials: hydrogen_user / hydrogen_pass
- Check database exists: `psql -l`

### Module not found errors
- Backend: Make sure virtual environment is activated
- Frontend: Run `npm install` again

---

## Running in Production

### Backend
```bash
# Install production server
pip install gunicorn

# Run with gunicorn
gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker -b 0.0.0.0:8000
```

### Frontend
```bash
# Build for production
npm run build

# Serve with a static server
npx serve -s dist -p 3000
```

---

## Stop Services

### Backend
- Press `Ctrl+C` in the terminal running uvicorn

### Frontend
- Press `Ctrl+C` in the terminal running npm

### Database (if using Docker)
```bash
docker stop hydrogen_db
```
