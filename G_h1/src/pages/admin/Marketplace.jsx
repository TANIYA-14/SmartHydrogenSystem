import React, { useState } from 'react'
import base from '../../data/adminMock.json'
import OrdersTable from '../../components/admin/OrdersTable'
import RouteTracking from '../../components/admin/RouteTracking'

export default function Marketplace() {
  const [orders, setOrders] = useState(base.marketplace.orders)
  const [tracking, setTracking] = useState(base.marketplace.tracking)
  const onDispatch = (id) => {
    setOrders(orders.map(o=>o.id===id?{...o,status:'Dispatched'}:o))
  }
  const onTrack = (id) => {
    const t = tracking.find(x=>x.orderId===id)
    if(!t) setTracking([...tracking,{orderId:id,progress:10,location:'Plant'}])
    else setTracking(tracking.map(x=>x.orderId===id?{...x,progress:Math.min(100,x.progress+20),location:x.progress>=80?'Delivered':'On Route'}:x))
  }
  return (
    <div className="space-y-6">
      <OrdersTable orders={orders} onDispatch={onDispatch} onTrack={onTrack} />
      <RouteTracking items={tracking} />
    </div>
  )
}