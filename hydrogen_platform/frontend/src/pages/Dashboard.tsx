import React, { useEffect, useState } from 'react';
import { apiService } from '../services/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Battery, Zap, AlertTriangle, Wind, Sun } from 'lucide-react';

const Dashboard = () => {
    const [kpiData, setKpiData] = useState({
        solarPower: 0,
        windPower: 0,
        h2Production: 0,
        storageLevel: 0
    });
    const [forecastData, setForecastData] = useState<any[]>([]);
    const [storageData, setStorageData] = useState<any[]>([]);
    const [anomalies, setAnomalies] = useState<any[]>([]);

    useEffect(() => {
        fetchDashboardData();
        const interval = setInterval(fetchDashboardData, 5000); // Live update
        return () => clearInterval(interval);
    }, []);

    const fetchDashboardData = async () => {
        try {
            // 1. Get Storage Status
            const storageRes = await apiService.simulation.getStorage();
            setStorageData(storageRes.data);

            // Check for anomalies
            const critical = storageRes.data.filter((s: any) => s.status === 'critical');
            setAnomalies(critical);

            // 2. Mock Forecast Data (In real app, call ML API for next 24h)
            const now = new Date();
            const newForecast = Array.from({ length: 24 }, (_, i) => ({
                time: `${(now.getHours() + i) % 24}:00`,
                solar: Math.max(0, 50 * Math.sin((i + 6) * 0.2)),
                wind: Math.random() * 40 + 10,
                demand: 60 + Math.random() * 20
            }));
            setForecastData(newForecast);

            // 3. Update KPIs
            setKpiData({
                solarPower: Math.round(newForecast[0].solar),
                windPower: Math.round(newForecast[0].wind),
                h2Production: Math.round((newForecast[0].solar + newForecast[0].wind) * 0.75 / 33.33), // Approx conversion
                storageLevel: Math.round(storageRes.data[0]?.current_level_kg || 0)
            });

        } catch (error) {
            console.error("Error fetching dashboard data", error);
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white">Hydrogen Intelligence Dashboard</h1>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <KpiCard title="Solar Power" value={`${kpiData.solarPower} kW`} icon={<Sun className="text-yellow-400" />} />
                <KpiCard title="Wind Power" value={`${kpiData.windPower} kW`} icon={<Wind className="text-blue-400" />} />
                <KpiCard title="H₂ Production" value={`${kpiData.h2Production} kg/h`} icon={<Zap className="text-green-400" />} />
                <KpiCard title="Storage Level" value={`${kpiData.storageLevel} kg`} icon={<Battery className="text-purple-400" />} />
            </div>

            {/* Anomaly Alerts */}
            {anomalies.length > 0 && (
                <div className="bg-red-900/50 border border-red-500 p-4 rounded-lg flex items-center gap-3">
                    <AlertTriangle className="text-red-500 w-6 h-6" />
                    <div>
                        <h3 className="text-red-200 font-bold">Critical Anomaly Detected!</h3>
                        <p className="text-red-300 text-sm">
                            {anomalies.length} storage unit(s) reporting critical pressure/temperature levels. Check Storage Monitor immediately.
                        </p>
                    </div>
                </div>
            )}

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Energy Forecast Chart */}
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                    <h2 className="text-xl font-semibold text-white mb-4">24h Energy Forecast (ML Model)</h2>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={forecastData}>
                                <defs>
                                    <linearGradient id="colorSolar" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorWind" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                <XAxis dataKey="time" stroke="#9ca3af" />
                                <YAxis stroke="#9ca3af" />
                                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none' }} />
                                <Legend />
                                <Area type="monotone" dataKey="solar" stackId="1" stroke="#fbbf24" fill="url(#colorSolar)" name="Solar (kW)" />
                                <Area type="monotone" dataKey="wind" stackId="1" stroke="#60a5fa" fill="url(#colorWind)" name="Wind (kW)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Storage Monitor */}
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                    <h2 className="text-xl font-semibold text-white mb-4">Storage Unit Status</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-gray-300">
                            <thead>
                                <tr className="border-b border-gray-700">
                                    <th className="p-3">Unit ID</th>
                                    <th className="p-3">Level (kg)</th>
                                    <th className="p-3">Pressure (bar)</th>
                                    <th className="p-3">Temp (°C)</th>
                                    <th className="p-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {storageData.map((unit) => (
                                    <tr key={unit.id} className="border-b border-gray-800 hover:bg-slate-700/50">
                                        <td className="p-3">{unit.id}</td>
                                        <td className="p-3">{Math.round(unit.current_level_kg)} / {unit.capacity_kg}</td>
                                        <td className="p-3">{Math.round(unit.pressure_bar)}</td>
                                        <td className="p-3">{Math.round(unit.temperature_c)}</td>
                                        <td className="p-3">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${unit.status === 'critical' ? 'bg-red-500/20 text-red-400' :
                                                    unit.status === 'warning' ? 'bg-yellow-500/20 text-yellow-400' :
                                                        'bg-green-500/20 text-green-400'
                                                }`}>
                                                {unit.status.toUpperCase()}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

const KpiCard = ({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) => (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex items-center justify-between">
        <div>
            <p className="text-gray-400 text-sm">{title}</p>
            <p className="text-2xl font-bold text-white mt-1">{value}</p>
        </div>
        <div className="p-3 bg-slate-700 rounded-lg">{icon}</div>
    </div>
);

export default Dashboard;
