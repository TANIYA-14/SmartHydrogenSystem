import math

class TransportOptimizer:
    def __init__(self):
        # Mocked OSRM/Mapbox client
        pass

    def calculate_distance(self, loc1: str, loc2: str) -> float:
        # Mock distance calculation (km) based on string length hash for demo consistency
        return abs(hash(loc1) - hash(loc2)) % 500 + 50

    def optimize_route(self, vehicle_type: str, locations: list[str], cargo_load_kg: float):
        # 1. Vehicle Constraints
        vehicle_specs = {
            "truck_small": {"capacity": 500, "efficiency": 0.2, "carbon_factor": 0.5}, # 500kg, 0.2 L/km, 0.5 kgCO2/km
            "truck_large": {"capacity": 2000, "efficiency": 0.4, "carbon_factor": 1.2},
            "ship": {"capacity": 10000, "efficiency": 1.5, "carbon_factor": 3.0}
        }
        
        specs = vehicle_specs.get(vehicle_type, vehicle_specs["truck_small"])
        
        if cargo_load_kg > specs["capacity"]:
            return {
                "error": f"Cargo load {cargo_load_kg}kg exceeds vehicle capacity {specs['capacity']}kg"
            }

        # 2. Route Optimization (TSP - Nearest Neighbor Heuristic for demo)
        route = [locations[0]]
        unvisited = locations[1:]
        total_distance = 0
        
        current_loc = locations[0]
        while unvisited:
            nearest = min(unvisited, key=lambda x: self.calculate_distance(current_loc, x))
            dist = self.calculate_distance(current_loc, nearest)
            total_distance += dist
            route.append(nearest)
            unvisited.remove(nearest)
            current_loc = nearest
            
        # Return to start (optional, assuming one-way for delivery)
        
        # 3. Cost & Carbon Calculation
        fuel_consumed = total_distance * specs["efficiency"]
        carbon_emissions = total_distance * specs["carbon_factor"]
        
        # Hydrogen vs Diesel Savings (assuming H2 truck emits 0)
        # If this IS a hydrogen truck, savings = diesel equivalent
        carbon_saved = carbon_emissions if "hydrogen" in vehicle_type.lower() else 0
        
        estimated_cost = total_distance * 1.5 # $1.5 per km base rate
        
        return {
            "optimized_route": route,
            "total_distance_km": round(total_distance, 2),
            "estimated_cost_usd": round(estimated_cost, 2),
            "carbon_emissions_kg": round(carbon_emissions, 2),
            "carbon_saved_kg": round(carbon_saved, 2),
            "vehicle_used": vehicle_type,
            "capacity_utilization_pct": round(cargo_load_kg / specs["capacity"] * 100, 1)
        }
