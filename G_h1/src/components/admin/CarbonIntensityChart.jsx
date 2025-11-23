import React from 'react'
import Chart from '../../components/Chart'

export default function CarbonIntensityChart({ data }) {
  return <Chart type="area" data={data} xKey="name" yKeys={["ci"]} colors={["#00e6a6"]} />
}