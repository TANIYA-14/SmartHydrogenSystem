import React, { useState } from 'react';
import { apiService } from '../services/api';
import { Truck, MapPin, DollarSign, Leaf } from 'lucide-react';

const Transport = () => {
    const [request, setRequest] = useState({
        vehicle_type: 'truck_large',
        locations: ['Factory A', 'Storage Hub', 'Port Terminal'],
        cargo_load_kg: 1500
    });
    const [result, setResult] = useState<any>(null);

    const handleOptimize = async () => {
        try {
            const res = await apiService.transport.optimizeDelivery(request);
            setResult(res.data);
        } catch (error) {
            console.error("Optimization failed", error);
        }
    };

    const addLocation = () => {
        setRequest({ ...request, locations: [...request.locations, ''] });
    };

    const updateLocation = (index: number, value: string) => {
        const newLocs = [...request.locations];
        newLocs[index] = value;
        setRequest({ ...request, locations: newLocs });
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white">Transport Optimization</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Input Form */}
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                    <h2 className="text-xl font-semibold text-white mb-4">Delivery Parameters</h2>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-slate-400 text-sm mb-1">Vehicle Type</label>
                            <select
                                value={request.vehicle_type}
                                onChange={(e) => setRequest({ ...request, vehicle_type: e.target.value })}
                                className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white"
                            >
                                <option value="truck_small">Small Truck (500kg)</option>
                                <option value="truck_large">Large Truck (2000kg)</option>
                                <option value="ship">Cargo Ship (10000kg)</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-slate-400 text-sm mb-1">Cargo Load (kg)</label>
                            <input
                                type="number"
                                value={request.cargo_load_kg}
                                onChange={(e) => setRequest({ ...request, cargo_load_kg: parseFloat(e.target.value) })}
                                className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white"
                            />
                        </div>

                        <div>
                            <label className="block text-slate-400 text-sm mb-1">Stops</label>
                            {request.locations.map((loc, idx) => (
                                <div key={idx} className="flex gap-2 mb-2">
                                    <MapPin className="text-slate-500 w-5 h-5 mt-2" />
                                    <input
                                        type="text"
                                        value={loc}
                                        onChange={(e) => updateLocation(idx, e.target.value)}
                                        className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white"
                                        placeholder={`Location ${idx + 1}`}
                                    />
                                </div>
                            ))}
                            <button onClick={addLocation} className="text-blue-400 text-sm hover:underline">+ Add Stop</button>
                        </div>

                        <button
                            onClick={handleOptimize}
                            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold"
                        >
                            Optimize Route
                        </button>
                    </div>
                </div>

                {/* Results Panel */}
                <div className="lg:col-span-2 bg-slate-800 p-6 rounded-xl border border-slate-700">
                    <h2 className="text-xl font-semibold text-white mb-4">Optimization Results</h2>

                    {result ? (
                        <div className="space-y-6">
                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="bg-slate-700 p-4 rounded-lg">
                                    <p className="text-slate-400 text-xs">Total Distance</p>
                                    <p className="text-xl font-bold text-white">{result.total_distance_km} km</p>
                                </div>
                                <div className="bg-slate-700 p-4 rounded-lg">
                                    <p className="text-slate-400 text-xs">Est. Cost</p>
                                    <p className="text-xl font-bold text-green-400">${result.estimated_cost_usd}</p>
                                </div>
                                <div className="bg-slate-700 p-4 rounded-lg">
                                    <p className="text-slate-400 text-xs">Carbon Emitted</p>
                                    <p className="text-xl font-bold text-orange-400">{result.carbon_emissions_kg} kg</p>
                                </div>
                                <div className="bg-slate-700 p-4 rounded-lg">
                                    <p className="text-slate-400 text-xs">Carbon Saved</p>
                                    <p className="text-xl font-bold text-blue-400">{result.carbon_saved_kg} kg</p>
                                </div>
                            </div>

                            {/* Route Visualization (Mock Map) */}
                            <div className="bg-slate-900 h-64 rounded-lg flex items-center justify-center border border-slate-600 relative overflow-hidden">
                                <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center"></div>
                                <div className="relative z-10 flex items-center gap-4">
                                    {result.optimized_route.map((loc: string, idx: number) => (
                                        <div key={idx} className="flex items-center">
                                            <div className="bg-blue-600 px-3 py-1 rounded-full text-white text-sm font-bold">
                                                {loc}
                                            </div>
                                            {idx < result.optimized_route.length - 1 && (
                                                <div className="w-12 h-1 bg-blue-600/50"></div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {result.error && (
                                <div className="bg-red-900/50 text-red-200 p-4 rounded border border-red-500">
                                    Error: {result.error}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-500">
                            <Truck className="w-16 h-16 mb-4 opacity-20" />
                            <p>Enter parameters and click Optimize to see results</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Transport;
