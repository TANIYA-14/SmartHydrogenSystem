import React from 'react'

export default function RouteTracking({ items=[] }) {
  return (
    <div className="glass rounded-xl p-4 border border-white/20">
      <div className="text-white/70 text-sm">Route Tracking</div>
      <div className="mt-2 grid gap-2">
        {items.map(it=>(
          <div key={it.orderId} className="grid grid-cols-3 items-center gap-2">
            <div className="text-white/80 text-sm">{it.orderId}</div>
            <div className="w-full bg-white/10 rounded h-2 overflow-hidden">
              <div className="bg-neon h-2" style={{width: `${it.progress}%`}}></div>
            </div>
            <div className="text-xs text-white/60">{it.location}</div>
          </div>
        ))}
      </div>
    </div>
  )
}