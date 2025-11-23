import React from 'react'
import Card from './Card'
import TransportRiskBadge from './TransportRiskBadge'

export default function TransportStats({ data }) {
  const items = [
    { title: 'Total Distance', value: `${data.distance} km` },
    { title: 'Estimated Duration', value: `${data.duration} h` },
    { title: 'Weather', value: `${data.weather.condition} • ${data.weather.temp}°C` },
    { title: 'Traffic Level', value: data.traffic_level },
    { title: 'Estimated Cost', value: `$${data.estimated_cost}` }
  ]
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {items.map(i=> (
        <Card key={i.title} title={i.title} value={i.value} />
      ))}
      <div className="glass rounded-xl p-4 border border-white/20">
        <div className="text-white/70 text-sm">Risk Score</div>
        <div className="mt-2"><TransportRiskBadge score={data.risk_score} /></div>
      </div>
    </div>
  )
}