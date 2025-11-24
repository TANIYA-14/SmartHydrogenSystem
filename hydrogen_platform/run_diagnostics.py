import requests
import time
import json

BASE_URL = "http://localhost:8000"
ADMIN_EMAIL = "admin@hydrogen.com"
ADMIN_PASS = "admin123"

def print_pass(msg):
    print(f"✅ PASS: {msg}")

def print_fail(msg):
    print(f"❌ FAIL: {msg}")

def run_tests():
    print("🚀 Starting System Diagnostics...")
    
    # 1. Auth Test
    try:
        auth_res = requests.post(f"{BASE_URL}/auth/token", data={"username": ADMIN_EMAIL, "password": ADMIN_PASS})
        if auth_res.status_code == 200:
            token = auth_res.json()["access_token"]
            headers = {"Authorization": f"Bearer {token}"}
            print_pass("Authentication (Login)")
        else:
            print_fail(f"Authentication failed: {auth_res.text}")
            return
    except Exception as e:
        print_fail(f"Backend not reachable: {e}")
        return

    # 2. ML Inference Test
    try:
        ml_res = requests.post(f"{BASE_URL}/predict/energy", json={
            "hour": 12, "month": 6, "temperature": 25.0, "wind_speed": 10.0, "irradiance": 800.0
        }, headers=headers)
        if ml_res.status_code == 200:
            print_pass("ML Inference (Energy Prediction)")
        else:
            print_fail(f"ML Inference failed: {ml_res.text}")
    except:
        print_fail("ML Inference Exception")

    # 3. Simulation Test
    try:
        sim_res = requests.post(f"{BASE_URL}/simulation/run", json={
            "simulation_id": 1, "hours": 5, "base_energy_kw": 1000, "variability_pct": 0.1
        }, headers=headers)
        if sim_res.status_code == 200:
            print_pass("Simulation Engine (Scenario Runner)")
        else:
            print_fail(f"Simulation failed: {sim_res.text}")
    except:
        print_fail("Simulation Exception")

    # 4. Transport Test
    try:
        trans_res = requests.post(f"{BASE_URL}/transport/optimize", json={
            "vehicle_type": "truck_large", "locations": ["A", "B", "C"], "cargo_load_kg": 1000
        }, headers=headers)
        if trans_res.status_code == 200:
            print_pass("Transport Optimizer")
        else:
            print_fail(f"Transport failed: {trans_res.text}")
    except:
        print_fail("Transport Exception")

    # 5. Admin Health Test
    try:
        health_res = requests.get(f"{BASE_URL}/admin/health", headers=headers)
        if health_res.status_code == 200:
            print_pass("Admin Health Check")
        else:
            print_fail(f"Admin Health failed: {health_res.text}")
    except:
        print_fail("Admin Health Exception")

    print("\n🎉 Diagnostics Complete!")

if __name__ == "__main__":
    run_tests()
