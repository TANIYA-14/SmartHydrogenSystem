import React from 'react'

export default function TransportRiskBadge({ score }) {
  let color = 'bg-green-500/20 text-green-300 border-green-400/50'
  if (score >= 70) color = 'bg-red-500/20 text-red-300 border-red-400/50'
  else if (score >= 40) color = 'bg-yellow-500/20 text-yellow-200 border-yellow-300/50'
  return (
    <span className={`px-3 py-1 rounded-full border ${color}`}>{score}</span>
  )
}