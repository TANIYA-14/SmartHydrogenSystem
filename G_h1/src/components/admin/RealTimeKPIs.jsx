import React from 'react'
import Card from '../../components/Card'

export default function RealTimeKPIs({ items=[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {items.map(i=>(<Card key={i.title} title={i.title} value={i.value} />))}
    </div>
  )
}