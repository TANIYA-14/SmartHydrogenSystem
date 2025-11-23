import React from 'react'
import Chart from '../../components/Chart'

export default function EfficiencyChart({ data }) {
  return <Chart type="line" data={data} xKey="name" yKeys={["efficiency"]} colors={["#39FF14"]} />
}