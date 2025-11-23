import React from 'react'
import Card from '../components/Card'
import Chart from '../components/Chart'

const monthly = Array.from({length:12}).map((_,i)=>({name:`M${i+1}`, revenue: Math.round(1200000+Math.random()*250000), cost: Math.round(800000+Math.random()*200000)}))
export default function RevenueDashboard() {
  const profit = monthly.map(m=>({name:m.name, profit: m.revenue - m.cost}))
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Monthly Revenue" value="$1.2M" />
        <Card title="Monthly Cost" value="$0.82M" />
        <Card title="Gross Margin" value="31%" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Chart type="line" data={monthly} xKey="name" yKeys={['revenue','cost']} colors={['#39FF14','#00e6a6']} />
        <Chart type="area" data={profit} xKey="name" yKeys={['profit']} colors={['#39FF14']} />
      </div>
    </div>
  )
}