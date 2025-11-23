import React from 'react'
import Card from '../components/Card'
import Table from '../components/Table'

const operators = [
  {name:'A. Sharma', role:'Plant Operator', shift:'Day', tasks:'Calibration, Safety'},
  {name:'K. Patel', role:'Transport Lead', shift:'Night', tasks:'Dispatch, Routing'},
  {name:'L. Nguyen', role:'Market Ops', shift:'Day', tasks:'Pricing, Settlement'},
  {name:'Z. Khan', role:'Analytics', shift:'Evening', tasks:'Modeling, Reporting'}
]
export default function Operators() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Active Operators" value="24" />
        <Card title="Open Tasks" value="38" />
        <Card title="Compliance Score" value="98%" />
      </div>
      <Table columns={[{header:'Name',accessor:'name'},{header:'Role',accessor:'role'},{header:'Shift',accessor:'shift'},{header:'Tasks',accessor:'tasks'}]} rows={operators} />
    </div>
  )
}