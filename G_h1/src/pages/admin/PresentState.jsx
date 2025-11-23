import React from 'react'
import data from '../../data/adminMock.json'
import RealTimeCard from '../../components/admin/RealTimeCard'
import RenewableInputChart from '../../components/admin/RenewableInputChart'
import Alert from '../../components/admin/Alert'
import EfficiencyChart from '../../components/admin/EfficiencyChart'

export default function PresentState() {
  const s = data.plantState
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {s.kpis.map(k=>(<RealTimeCard key={k.title} title={k.title} value={k.value} subtitle={k.subtitle} />))}
      </div>
      <RenewableInputChart data={s.renewableInput} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2"><EfficiencyChart data={s.efficiency} /></div>
        <div className="grid gap-3">{s.alerts.map((a,i)=>(<Alert key={i} severity={a.severity} message={a.message} action={a.action} />))}</div>
      </div>
    </div>
  )
}