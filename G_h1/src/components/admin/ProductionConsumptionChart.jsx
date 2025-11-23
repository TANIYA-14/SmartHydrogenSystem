import React from 'react'
import Chart from '../../components/Chart'

export default function ProductionConsumptionChart({ data }) {
  return <Chart type="line" data={data} xKey="name" yKeys={["production","consumption"]} colors={["#39FF14","#00e6a6"]} />
}