# Quick Start Guide - Hydrogen Platform

## Fix TypeScript Errors

The TypeScript errors you're seeing are because npm dependencies haven't been installed yet. Follow these steps:

### Option 1: Manual Installation (Recommended)

Open a **new terminal** (outside of VS Code if needed) and run:

```bash
cd d:\antgravity\hydrogen_platform\frontend
npm install
```

This will install all dependencies including `vite` and `@vitejs/plugin-react`. The TypeScript errors will disappear once installation completes (1-3 minutes).

### Option 2: Use Docker (No npm needed)

Skip npm install entirely and use Docker:

```bash
cd d:\antgravity\hydrogen_platform
docker-compose up --build
```

Docker will handle all dependencies automatically.

---

## Complete Setup Steps

### 1. Install Frontend Dependencies (if not using Docker)

```bash
cd d:\antgravity\hydrogen_platform\frontend
npm install
```

### 2. Start with Docker Compose

```bash
cd d:\antgravity\hydrogen_platform
docker-compose up --build
```

This starts:
- Backend: http://localhost:8000
- Frontend: http://localhost:3000
- Database: localhost:5432

### 3. Seed Database (in new terminal)

```bash
docker-compose exec backend python -m app.seed_data
```

### 4. Train ML Models (in new terminal)

```bash
docker-compose exec backend python backend/ml_models/train_models.py
```

### 5. Access Application

Open http://localhost:3000 and login with:
- Email: `admin@hydrogen.com`
- Password: `admin123`

---

## Alternative: Run Locally (Without Docker)

### Backend

```bash
cd d:\antgravity\hydrogen_platform\backend

# Install Python dependencies
pip install -r requirements.txt

# Set environment variables (Windows)
set DATABASE_URL=postgresql+asyncpg://hydrogen_user:hydrogen_pass@localhost:5432/hydrogen_db
set SECRET_KEY=supersecretkey

# Run server
uvicorn app.main:app --reload
```

### Frontend

```bash
cd d:\antgravity\hydrogen_platform\frontend

# Install dependencies
npm install

# Run dev server
npm run dev
```

### Database

You'll need PostgreSQL/TimescaleDB running locally on port 5432.

---

## Troubleshooting

### TypeScript Errors Won't Go Away

1. Make sure `npm install` completed successfully
2. Check that `node_modules` folder exists in `frontend/`
3. Restart VS Code TypeScript server: `Ctrl+Shift+P` → "TypeScript: Restart TS Server"

### Docker Issues

```bash
# Clean up and rebuild
docker-compose down -v
docker-compose up --build
```

### Port Already in Use

```bash
# Find and kill process on port 3000 or 8000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

## Verify Installation

After npm install completes, verify:

```bash
cd d:\antgravity\hydrogen_platform\frontend
npm run build
```

Should build without errors.

---

## Next Steps

Once the system is running:

1. **Login** at http://localhost:3000
2. **Dashboard** - View KPIs and charts
3. **Simulation** - Run hydrogen production simulations
4. **Transport** - Optimize delivery routes

See [walkthrough.md](file:///C:/Users/taniy/.gemini/antigravity/brain/633def74-8ebf-4ed1-b68e-d37888d83b7e/walkthrough.md) for complete documentation.
