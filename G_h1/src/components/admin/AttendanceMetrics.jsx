import React from 'react'
import Card from '../../components/Card'

export default function AttendanceMetrics({ data }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card title="Present" value={String(data.present)} />
      <Card title="Absent" value={String(data.absent)} />
      <Card title="On Leave" value={String(data.onLeave)} />
    </div>
  )
}