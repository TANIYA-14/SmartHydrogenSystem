import React from 'react'

export default function Card({ title, value, subtitle, children }) {
  return (
    <div className="glass rounded-xl p-4 border border-white/20 transition-transform hover:-translate-y-0.5 hover:shadow-glass">
      <div className="text-white/70 text-sm">{title}</div>
      <div className="mt-2 text-2xl font-semibold neon-glow">{value}</div>
      {subtitle && <div className="text-white/50 text-xs mt-1">{subtitle}</div>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}