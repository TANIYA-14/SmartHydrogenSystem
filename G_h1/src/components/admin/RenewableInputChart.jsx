import React from 'react'
import Chart from '../../components/Chart'

export default function RenewableInputChart({ data }) {
  return <Chart type="area" data={data} xKey="name" yKeys={["solar","wind","hydro"]} colors={["#39FF14","#00e6a6","#3b82f6"]} />
}