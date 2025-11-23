import React from 'react'

export default function AIPredictionsPanel({ items=[] }) {
  return (
    <div className="glass rounded-xl p-4 border border-white/20">
      <div className="text-white/70 text-sm">AI Predictions</div>
      <div className="mt-2 grid gap-2">
        {items.map(i=>(
          <div key={i.label} className="flex items-center justify-between bg-white/5 rounded px-3 py-2">
            <div className="text-white/80">{i.label}</div>
            <div className="text-neon">{Math.round(i.score*100)}%</div>
          </div>
        ))}
      </div>
    </div>
  )
}