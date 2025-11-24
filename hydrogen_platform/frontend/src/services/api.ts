import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const apiService = {
    auth: {
        login: (username: string, password: string) => {
            const formData = new FormData();
            formData.append('username', username);
            formData.append('password', password);
            return api.post('/auth/token', formData);
        },
        register: (email: string, password: string, full_name: string, role: string = 'user') =>
            api.post('/auth/register', { email, password, full_name, role }),
    },
    ml: {
        predictEnergy: (data: { hour: number; month: number; temperature: number; wind_speed: number; irradiance: number }) =>
            api.post('/predict/energy', data),
        predictEfficiency: (data: { load_pct: number; temp_c: number }) =>
            api.post('/predict/electrolyzer-efficiency', data),
    },
    simulation: {
        start: (name: string, config: any) => api.post('/simulation/start', { name, config }),
        step: (simId: number, energyKw: number) => api.post(`/simulation/${simId}/step`, null, { params: { energy_kw: energyKw } }),
        runScenario: (data: { simulation_id: number; hours: number; base_energy_kw: number; variability_pct: number }) =>
            api.post('/simulation/run', data),
        getStorage: () => api.get('/simulation/storage'),
    },
    transport: {
        getVehicles: () => api.get('/transport/vehicles'),
        createVehicle: (data: any) => api.post('/transport/vehicles', data),
        optimizeDelivery: (data: { vehicle_type: string; locations: string[]; cargo_load_kg: number }) =>
            api.post('/transport/optimize', data),
        createDelivery: (data: any) => api.post('/transport/deliveries', data),
    },
    admin: {
        getUsers: () => api.get('/admin/users'),
        deleteUser: (userId: number) => api.delete(`/admin/users/${userId}`),
        updateUserRole: (userId: number, role: string) => api.put(`/admin/users/${userId}/role`, null, { params: { role } }),
        getSystemHealth: () => api.get('/admin/health'),
        getModelPerformance: () => api.get('/admin/models/performance'),
    },
};

export default api;
