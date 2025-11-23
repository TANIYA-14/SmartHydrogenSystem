import React from 'react'

export default function FleetRecommendation({ items=[] }) {
  return (
    <div className="glass rounded-xl p-4 border border-white/20">
      <div className="text-white/70 text-sm">Fleet Recommendation</div>
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map(it=>(
          <div key={it.mode} className="rounded-lg bg-white/5 p-3">
            <div className="text-neon font-semibold">{it.mode}</div>
            <div className="mt-1 text-xs text-white/70">Cost: ${it.cost}/kg</div>
            <div className="text-xs text-white/70">Distance: {it.distance} km</div>
            <div className="text-xs text-white/70">Efficiency: {it.efficiency}%</div>
            <div className="text-xs text-white/70">Safety: {it.safety}</div>
          </div>
        ))}
      </div>
    </div>
  )
}