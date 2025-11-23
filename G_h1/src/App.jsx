import React from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import HeaderBanner from './components/HeaderBanner'
import Footer from './components/Footer'
import Sidebar from './components/Sidebar'
import PresentState from './pages/admin/PresentState'
import Transport from './pages/admin/Transport'
import Marketplace from './pages/admin/Marketplace'
import Revenue from './pages/admin/Revenue'
import Operators from './pages/admin/Operators'
import Analytics from './pages/admin/Analytics'

export default function App() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <HeaderBanner />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 space-y-6">
          <Routes>
            <Route path="/" element={<PresentState />} />
            <Route path="/admin/transport" element={<Transport />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/revenue" element={<Revenue />} />
            <Route path="/operators" element={<Operators />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  )
}