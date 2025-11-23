import React from 'react'
import Table from '../../components/Table'

export default function DispatchTable({ rows=[] }) {
  const columns = [
    { header: 'Asset', accessor: 'asset' },
    { header: 'Route', accessor: 'route' },
    { header: 'Load', accessor: 'load' },
    { header: 'ETA', accessor: 'eta' },
    { header: 'Status', accessor: 'status' }
  ]
  return <Table columns={columns} rows={rows} />
}