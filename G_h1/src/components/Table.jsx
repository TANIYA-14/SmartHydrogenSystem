import React from 'react'

export default function Table({ columns=[], rows=[] }) {
  return (
    <div className="glass rounded-xl border border-white/20 overflow-hidden">
      <table className="min-w-full text-sm">
        <thead className="bg-white/5">
          <tr>
            {columns.map(c=>(
              <th key={c.accessor} className="text-left px-4 py-3 text-white/70">{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r,ri)=>(
            <tr key={ri} className="odd:bg-white/0 even:bg-white/5 hover:bg-white/10 transition-colors">
              {columns.map(c=>(
                <td key={c.accessor} className="px-4 py-3">{r[c.accessor]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}