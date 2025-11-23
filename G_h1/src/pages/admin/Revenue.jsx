import React from 'react'
import data from '../../data/adminMock.json'
import RevenueSummary from '../../components/admin/RevenueSummary'
import CarbonIntensityChart from '../../components/admin/CarbonIntensityChart'
import ProfitChart from '../../components/admin/ProfitChart'
import YearPredictionChart from '../../components/admin/YearPredictionChart'

export default function Revenue() {
  return (
    <div className="space-y-6">
      <RevenueSummary totalRevenue={data.revenue.summary.totalRevenue} costPerKg={data.revenue.summary.costPerKg} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CarbonIntensityChart data={data.revenue.carbonIntensity} />
        <ProfitChart data={data.revenue.profit} />
      </div>
      <YearPredictionChart data={data.revenue.prediction} />
    </div>
  )
}