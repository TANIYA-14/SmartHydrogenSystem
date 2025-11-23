import React from 'react'
import Card from '../../components/Card'

export default function RevenueSummary({ totalRevenue, costPerKg }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card title="Total Revenue" value={`$${(totalRevenue/1000000).toFixed(2)}M`} />
      <Card title="Cost per kg" value={`$${costPerKg}/kg`} />
    </div>
  )
}