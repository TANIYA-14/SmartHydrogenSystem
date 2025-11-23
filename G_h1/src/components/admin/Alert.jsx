import React from 'react'

export default function Alert({ severity='low', message, action }) {
  const color = severity==='high' ? 'text-red-400' : severity==='medium' ? 'text-yellow-300' : 'text-white/80'
  return (
    <div className="glass rounded-xl p-4 border border-white/20">
      <div className={`text-sm ${color}`}>{severity.toUpperCase()}</div>
      <div className="mt-1 text-white">{message}</div>
      {action && <div className="mt-2 text-white/70 text-xs">{action}</div>}
    </div>
  )
}