import React from 'react'
import Card from '../components/Card'
import Chart from '../components/Chart'
import Table from '../components/Table'

const fleet = [
  {id:'TR-21', route:'Plant A → City Hub', load:'1.2 t', eta:'1h 10m', status:'En Route'},
  {id:'TR-32', route:'Plant B → Rail Yard', load:'0.8 t', eta:'2h 05m', status:'Scheduled'},
  {id:'TR-27', route:'City Hub → EcoChem', load:'0.6 t', eta:'45m', status:'En Route'}
]
const aiData = Array.from({length:24}).map((_,i)=>({name:`H${i}`, efficiency: Math.round(80+Math.random()*20), risk: Math.round(5+Math.random()*10)}))
export default function TransportManagement() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="AI Route Score" value="94" subtitle="Optimized congestion and emissions" />
        <Card title="Average Load Factor" value="87%" subtitle="Utilization across assets" />
        <Card title="Incidents Today" value="0" subtitle="Predictive risk mitigation" />
      </div>
      <Chart type="line" data={aiData} xKey="name" yKeys={['efficiency','risk']} colors={['#39FF14','#ff7f50']} />
      <Table columns={[{header:'Asset',accessor:'id'},{header:'Route',accessor:'route'},{header:'Load',accessor:'load'},{header:'ETA',accessor:'eta'},{header:'Status',accessor:'status'}]} rows={fleet} />
    </div>
  )
}