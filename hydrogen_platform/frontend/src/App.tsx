import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Simulation from './pages/Simulation';
import Transport from './pages/Transport';
import Admin from './pages/Admin';
import './index.css';

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
    const token = localStorage.getItem('token');
    return token ? <>{children}</> : <Navigate to="/login" />;
};

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-slate-900 text-white">
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/" element={
                        <PrivateRoute>
                            <Layout>
                                <Dashboard />
                            </Layout>
                        </PrivateRoute>
                    } />
                    <Route path="/simulation" element={
                        <PrivateRoute>
                            <Layout>
                                <Simulation />
                            </Layout>
                        </PrivateRoute>
                    } />
                    <Route path="/transport" element={
                        <PrivateRoute>
                            <Layout>
                                <Transport />
                            </Layout>
                        </PrivateRoute>
                    } />
                    <Route path="/admin" element={
                        <PrivateRoute>
                            <Layout>
                                <Admin />
                            </Layout>
                        </PrivateRoute>
                    } />
                </Routes>
            </div>
        </Router>
    );
}

const Layout = ({ children }: { children: React.ReactNode }) => (
    <div className="flex h-screen">
        <nav className="w-64 bg-slate-800 border-r border-slate-700 p-4 space-y-4">
            <div className="text-xl font-bold text-blue-400 mb-8 px-2">H2 Platform</div>
            <a href="/" className="block px-4 py-2 hover:bg-slate-700 rounded text-slate-300 hover:text-white">Dashboard</a>
            <a href="/simulation" className="block px-4 py-2 hover:bg-slate-700 rounded text-slate-300 hover:text-white">Simulation</a>
            <a href="/transport" className="block px-4 py-2 hover:bg-slate-700 rounded text-slate-300 hover:text-white">Transport</a>
            <a href="/admin" className="block px-4 py-2 hover:bg-slate-700 rounded text-slate-300 hover:text-white">Admin</a>
            <div className="pt-8 border-t border-slate-700 mt-auto">
                <button onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }} className="w-full text-left px-4 py-2 text-red-400 hover:bg-slate-700 rounded">Logout</button>
            </div>
        </nav>
        <main className="flex-1 overflow-auto p-8">
            {children}
        </main>
    </div>
);

export default App;
