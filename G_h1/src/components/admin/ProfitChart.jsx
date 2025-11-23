import React from 'react'
import Chart from '../../components/Chart'

export default function ProfitChart({ data }) {
  return <Chart type="area" data={data} xKey="name" yKeys={["profit"]} colors={["#39FF14"]} />
}