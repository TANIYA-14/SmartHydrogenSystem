import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  return (
    <aside className="w-64 hidden lg:block p-4 glass min-h-[calc(100vh-72px)]">
      <div className="mb-4 text-sm uppercase tracking-widest text-white/60">Admin</div>
      <nav className="grid gap-2">
        {[
          {to:'/',label:'Dashboard'},
          {to:'/admin/transport',label:'Transport'},
          {to:'/marketplace',label:'Marketplace'},
          {to:'/revenue',label:'Revenue'},
          {to:'/operators',label:'Operators'},
          {to:'/analytics',label:'Analytics'}
        ].map(i=>(
          <NavLink key={i.to} to={i.to} className={({isActive})=>`px-3 py-2 rounded-md transition-colors ${isActive?'bg-white/10 text-neon':'text-white/80 hover:bg-white/10'}`}>
            {i.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}