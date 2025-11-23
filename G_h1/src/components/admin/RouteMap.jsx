import React from 'react'

export default function RouteMap({ waypoints=[] }) {
  return (
    <div className="glass rounded-xl p-4 border border-white/20">
      <div className="text-white/70 text-sm mb-3">Route Map</div>
      <div className="relative h-24">
        <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-1 bg-white/20"></div>
        <div className="flex justify-between items-center h-full px-4">
          {waypoints.map((p,i)=>(
            <div key={p.name} className="flex flex-col items-center">
              <div className="h-4 w-4 rounded-full bg-neon"></div>
              <div className="mt-2 text-xs text-white/70">{p.name}</div>
              {i<waypoints.length-1 && <div className="text-[10px] text-white/40">→</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}