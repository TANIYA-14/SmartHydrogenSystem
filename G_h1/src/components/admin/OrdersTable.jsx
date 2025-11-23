import React from 'react'

export default function OrdersTable({ orders=[], onDispatch, onTrack }) {
  return (
    <div className="glass rounded-xl border border-white/20 overflow-hidden">
      <table className="min-w-full text-sm">
        <thead className="bg-white/5">
          <tr>
            {['Order','Product','Price','Qty','Status','Actions'].map(h=>(
              <th key={h} className="text-left px-4 py-3 text-white/70">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {orders.map((r)=>(
            <tr key={r.id} className="odd:bg-white/0 even:bg-white/5">
              <td className="px-4 py-3">{r.id}</td>
              <td className="px-4 py-3">{r.product}</td>
              <td className="px-4 py-3">{r.price}</td>
              <td className="px-4 py-3">{r.qty}</td>
              <td className="px-4 py-3">{r.status}</td>
              <td className="px-4 py-3 flex gap-2">
                <button className="px-3 py-1 rounded bg-neon text-black" onClick={()=>onDispatch && onDispatch(r.id)}>Dispatch</button>
                <button className="px-3 py-1 rounded bg-white/10" onClick={()=>onTrack && onTrack(r.id)}>Track</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}