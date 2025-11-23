import React from 'react'
import Card from '../components/Card'
import Chart from '../components/Chart'
import Table from '../components/Table'
import Hero from '../components/Hero'

const kpis = [
  {title:'Hydrogen Produced', value:'12.5 t/day', subtitle:'+4%'},
  {title:'Energy Efficiency', value:'92%', subtitle:'+1.2%'},
  {title:'CO₂ Avoided', value:'18.3 t/day', subtitle:'+8%'},
  {title:'Active Contracts', value:'37', subtitle:'Market'}
]

const prodData = Array.from({length:12}).map((_,i)=>({name:`M${i+1}`, production: Math.round(800+Math.random()*200), demand: Math.round(740+Math.random()*220)}))
const revenueData = Array.from({length:8}).map((_,i)=>({name:`W${i+1}`, revenue: Math.round(120+Math.random()*50), cost: Math.round(80+Math.random()*30)}))
const orders = [
  {id:'#A104', buyer:'HydroGrid Ltd', volume:'2.4 t', status:'Dispatched'},
  {id:'#A105', buyer:'NovaRail', volume:'1.8 t', status:'Scheduled'},
  {id:'#A106', buyer:'EcoChem', volume:'3.2 t', status:'Pending'},
  {id:'#A107', buyer:'SunFuel', volume:'2.0 t', status:'Delivered'}
]
export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <Hero />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map(k=><Card key={k.title} title={k.title} value={k.value} subtitle={k.subtitle} />)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <Chart type="area" data={prodData} xKey="name" yKeys={['production','demand']} colors={['#39FF14','#00e6a6']} />
        </div>
        <div>
          <Chart type="bar" data={revenueData} xKey="name" yKeys={['revenue','cost']} colors={['#39FF14','#00e6a6']} />
        </div>
      </div>
      <Table columns={[{header:'Order',accessor:'id'},{header:'Buyer',accessor:'buyer'},{header:'Volume',accessor:'volume'},{header:'Status',accessor:'status'}]} rows={orders} />
    </div>
  )
}