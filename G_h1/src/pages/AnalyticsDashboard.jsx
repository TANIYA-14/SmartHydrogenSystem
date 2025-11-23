import React from 'react'
import Card from '../components/Card'
import Chart from '../components/Chart'

const model = Array.from({length:30}).map((_,i)=>({name:`T${i+1}`, accuracy: Math.round(90+Math.random()*8), drift: Math.round(Math.random()*5)}))
export default function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Model Accuracy" value="93%" />
        <Card title="Data Throughput" value="2.3 GB/h" />
        <Card title="Alerts Last 24h" value="3" />
      </div>
      <Chart type="line" data={model} xKey="name" yKeys={['accuracy','drift']} colors={['#39FF14','#ff7f50']} />
    </div>
  )
}