import React from 'react'
import data from '../../data/adminMock.json'
import ProductionConsumptionChart from '../../components/admin/ProductionConsumptionChart'
import RealTimeKPIs from '../../components/admin/RealTimeKPIs'
import CarbonIntensityReport from '../../components/admin/CarbonIntensityReport'
import AIPredictionsPanel from '../../components/admin/AIPredictionsPanel'

export default function Analytics() {
  return (
    <div className="space-y-6">
      <ProductionConsumptionChart data={data.analytics.prodCons} />
      <RealTimeKPIs items={data.analytics.kpis} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CarbonIntensityReport data={data.analytics.carbon} />
        <AIPredictionsPanel items={data.analytics.predictions} />
      </div>
    </div>
  )
}