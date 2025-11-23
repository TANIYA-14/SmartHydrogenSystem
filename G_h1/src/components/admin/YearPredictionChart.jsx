import React from 'react'
import Chart from '../../components/Chart'

export default function YearPredictionChart({ data }) {
  return <Chart type="line" data={data} xKey="year" yKeys={["value"]} colors={["#39FF14"]} />
}