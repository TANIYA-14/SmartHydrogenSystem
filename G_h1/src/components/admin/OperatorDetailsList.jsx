import React from 'react'

export default function OperatorDetailsList({ items=[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {items.map(i=>(
        <div key={i.name} className="glass rounded-xl p-4 border border-white/20">
          <div className="text-white">{i.name}</div>
          <div className="text-white/70 text-sm">{i.tasks}</div>
          <div className="mt-1 text-neon text-sm">Performance {i.performance}</div>
        </div>
      ))}
    </div>
  )
}