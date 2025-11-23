import React from 'react'
import Table from '../../components/Table'

export default function ShiftRosterTable({ rows=[] }) {
  const columns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Shift', accessor: 'shift' },
    { header: 'Role', accessor: 'role' }
  ]
  return <Table columns={columns} rows={rows} />
}