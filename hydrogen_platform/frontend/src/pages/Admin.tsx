import React, { useEffect, useState } from 'react';
import { apiService } from '../services/api';
import { Users, Trash2, Shield, Activity, Database, Cpu } from 'lucide-react';

const Admin = () => {
    const [users, setUsers] = useState<any[]>([]);
    const [health, setHealth] = useState<any>(null);
    const [modelPerf, setModelPerf] = useState<any>(null);

    useEffect(() => {
        fetchAdminData();
    }, []);

    const fetchAdminData = async () => {
        try {
            const [usersRes, healthRes, modelRes] = await Promise.all([
                apiService.admin.getUsers(),
                apiService.admin.getSystemHealth(),
                apiService.admin.getModelPerformance()
            ]);
            setUsers(usersRes.data);
            setHealth(healthRes.data);
            setModelPerf(modelRes.data);
        } catch (error) {
            console.error("Admin data fetch failed", error);
        }
    };

    const handleDeleteUser = async (id: number) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            await apiService.admin.deleteUser(id);
            fetchAdminData();
        }
    };

    const handleRoleUpdate = async (id: number, newRole: string) => {
        await apiService.admin.updateUserRole(id, newRole);
        fetchAdminData();
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-white">Admin Control Panel</h1>

            {/* System Health */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                    <h3 className="text-slate-400 text-sm mb-2 flex items-center gap-2">
                        <Activity className="w-4 h-4" /> System Status
                    </h3>
                    <p className="text-2xl font-bold text-green-400">{health?.status.toUpperCase() || 'LOADING...'}</p>
                    <p className="text-xs text-slate-500 mt-1">Database: {health?.database}</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                    <h3 className="text-slate-400 text-sm mb-2 flex items-center gap-2">
                        <Cpu className="w-4 h-4" /> Resource Usage
                    </h3>
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm text-slate-300">
                            <span>CPU</span>
                            <span>{health?.cpu_usage_pct}%</span>
                        </div>
                        <div className="w-full bg-slate-700 h-2 rounded-full">
                            <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${health?.cpu_usage_pct}%` }}></div>
                        </div>
                        <div className="flex justify-between text-sm text-slate-300">
                            <span>Memory</span>
                            <span>{health?.memory_usage_pct}%</span>
                        </div>
                        <div className="w-full bg-slate-700 h-2 rounded-full">
                            <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${health?.memory_usage_pct}%` }}></div>
                        </div>
                    </div>
                </div>
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                    <h3 className="text-slate-400 text-sm mb-2 flex items-center gap-2">
                        <Database className="w-4 h-4" /> ML Performance
                    </h3>
                    {modelPerf && (
                        <div className="text-sm text-slate-300 space-y-1">
                            <p>Solar MAE: <span className="text-white">{modelPerf.solar_model.mae}</span></p>
                            <p>Wind MAE: <span className="text-white">{modelPerf.wind_model.mae}</span></p>
                            <p>Anomaly Precision: <span className="text-white">{modelPerf.anomaly_detection.precision}</span></p>
                        </div>
                    )}
                </div>
            </div>

            {/* User Management */}
            <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                <div className="p-6 border-b border-slate-700">
                    <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                        <Users className="w-5 h-5" /> User Management
                    </h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-slate-300">
                        <thead className="bg-slate-900/50">
                            <tr>
                                <th className="p-4">ID</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">Full Name</th>
                                <th className="p-4">Role</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} className="border-b border-slate-700 hover:bg-slate-700/30">
                                    <td className="p-4">{user.id}</td>
                                    <td className="p-4">{user.email}</td>
                                    <td className="p-4">{user.full_name}</td>
                                    <td className="p-4">
                                        <select
                                            value={user.role}
                                            onChange={(e) => handleRoleUpdate(user.id, e.target.value)}
                                            className="bg-slate-900 border border-slate-600 rounded px-2 py-1 text-xs"
                                        >
                                            <option value="admin">Admin</option>
                                            <option value="user">User</option>
                                            <option value="viewer">Viewer</option>
                                        </select>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs ${user.is_active ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                            {user.is_active ? 'ACTIVE' : 'INACTIVE'}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <button
                                            onClick={() => handleDeleteUser(user.id)}
                                            className="text-red-400 hover:text-red-300 p-1"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Admin;
