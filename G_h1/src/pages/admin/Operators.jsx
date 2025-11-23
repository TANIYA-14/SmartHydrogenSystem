import React from 'react'
import data from '../../data/adminMock.json'
import ShiftRosterTable from '../../components/admin/ShiftRosterTable'
import OperatorDetailsList from '../../components/admin/OperatorDetailsList'
import AttendanceMetrics from '../../components/admin/AttendanceMetrics'

export default function Operators() {
  return (
    <div className="space-y-6">
      <AttendanceMetrics data={data.operators.attendance} />
      <ShiftRosterTable rows={data.operators.roster} />
      <OperatorDetailsList items={data.operators.details} />
    </div>
  )
}