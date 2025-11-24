import React, { useState } from 'react';
import { apiService } from '../services/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Play, Activity, Settings } from 'lucide-react';

const Simulation = () => {
    const [simConfig, setSimConfig] = useState({
        simulation_id: 1,
        hours: 24,
        base_energy_kw: 5000,
        variability_pct: 0.2
    });
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const runScenario = async () => {
        setLoading(true);
        try {
            const res = await apiService.simulation.runScenario(simConfig);
            setResults(res.data.scenario_results);
        } catch (error) {
            console.error("Simulation failed", error);
        }
        setLoading(false);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white">Digital Twin Simulation</h1>

            {/* Control Panel */}
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                    <Settings className="w-5 h-5" /> Scenario Configuration
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                        <label className="block text-slate-400 text-sm mb-1">Duration (Hours)</label>
                        <input
                            type="number"
                            value={simConfig.hours}
                            onChange={(e) => setSimConfig({ ...simConfig, hours: parseInt(e.target.value) })}
                            className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-slate-400 text-sm mb-1">Base Energy Input (kW)</label>
                        <input
                            type="number"
                            value={simConfig.base_energy_kw}
                            onChange={(e) => setSimConfig({ ...simConfig, base_energy_kw: parseFloat(e.target.value) })}
                            className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-slate-400 text-sm mb-1">Variability (0-1)</label>
                        <input
                            type="number"
                            step="0.1"
                            value={simConfig.variability_pct}
                            onChange={(e) => setSimConfig({ ...simConfig, variability_pct: parseFloat(e.target.value) })}
                            className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white"
                        />
                    </div>
                </div>
                <button
                    onClick={runScenario}
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 disabled:opacity-50"
                >
                    {loading ? <Activity className="animate-spin" /> : <Play className="w-4 h-4" />}
                    Run Scenario
                </button>
            </div>

            {/* Results */}
            {results.length > 0 && (
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                    <h2 className="text-xl font-semibold text-white mb-4">Simulation Results</h2>
                    <div className="h-96">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={results}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                <XAxis dataKey="hour" stroke="#9ca3af" label={{ value: 'Hour', position: 'insideBottom', offset: -5 }} />
                                <YAxis yAxisId="left" stroke="#3b82f6" label={{ value: 'H2 (kg)', angle: -90, position: 'insideLeft' }} />
                                <YAxis yAxisId="right" orientation="right" stroke="#10b981" label={{ value: 'Efficiency', angle: 90, position: 'insideRight' }} />
                                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none' }} />
                                <Legend />
                                <Line yAxisId="left" type="monotone" dataKey="produced_kg" stroke="#3b82f6" name="H2 Produced (kg)" />
                                <Line yAxisId="right" type="monotone" dataKey="efficiency" stroke="#10b981" name="Efficiency" />
                                <Line yAxisId="left" type="monotone" dataKey="temp_c" stroke="#f59e0b" name="Temp (°C)" dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Simulation;
