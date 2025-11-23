import React from 'react'
import Chart from '../../components/Chart'

export default function CarbonIntensityReport({ data }) {
  return <Chart type="bar" data={data} xKey="name" yKeys={["ci"]} colors={["#00e6a6"]} />
}