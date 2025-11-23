import React from 'react'
import Card from '../components/Card'
import Chart from '../components/Chart'
import Table from '../components/Table'

const activity = Array.from({length:10}).map((_,i)=>({name:`D${i+1}`, bids: Math.round(10+Math.random()*5), asks: Math.round(8+Math.random()*6)}))
const orders = [
  {id:'#M501', product:'H2 Bulk', price:'$3.8/kg', qty:'1.5 t', status:'Open'},
  {id:'#M502', product:'H2 Fuel', price:'$4.2/kg', qty:'0.9 t', status:'Filled'},
  {id:'#M503', product:'H2 Gas', price:'$3.6/kg', qty:'1.2 t', status:'Open'}
]
export default function Marketplace() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Active Listings" value="128" />
        <Card title="Filled Orders" value="76" />
        <Card title="Avg Market Price" value="$4.0/kg" />
      </div>
      <Chart type="bar" data={activity} xKey="name" yKeys={['bids','asks']} colors={['#39FF14','#00e6a6']} />
      <Table columns={[{header:'Order',accessor:'id'},{header:'Product',accessor:'product'},{header:'Price',accessor:'price'},{header:'Qty',accessor:'qty'},{header:'Status',accessor:'status'}]} rows={orders} />
    </div>
  )
}