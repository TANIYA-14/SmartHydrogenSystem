import React from 'react'
import { NavLink } from 'react-router-dom'

export default function NavBar() {
  return (
    <header className="sticky top-0 z-40 w-full glass">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-neon blur-[1px]"></div>
          <span className="text-xl font-semibold">Smart Hydrogen System</span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={({isActive}) => `hover:text-neon ${isActive ? 'text-neon' : 'text-white/80'}`}>Dashboard</NavLink>
          <NavLink to="/admin/transport" className={({isActive}) => `hover:text-neon ${isActive ? 'text-neon' : 'text-white/80'}`}>Transport</NavLink>
          <NavLink to="/marketplace" className={({isActive}) => `hover:text-neon ${isActive ? 'text-neon' : 'text-white/80'}`}>Marketplace</NavLink>
          <NavLink to="/revenue" className={({isActive}) => `hover:text-neon ${isActive ? 'text-neon' : 'text-white/80'}`}>Revenue</NavLink>
          <NavLink to="/operators" className={({isActive}) => `hover:text-neon ${isActive ? 'text-neon' : 'text-white/80'}`}>Operators</NavLink>
          <NavLink to="/analytics" className={({isActive}) => `hover:text-neon ${isActive ? 'text-neon' : 'text-white/80'}`}>Analytics</NavLink>
        </nav>
      </div>
    </header>
  )
}