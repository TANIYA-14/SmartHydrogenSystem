import React, { useState } from 'react'

export default function TransportForm({ onSubmit, loading }) {
  const [source, setSource] = useState('Kolkata')
  const [destination, setDestination] = useState('Bangalore')
  return (
    <div className="glass rounded-xl p-4 border border-white/20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        <div>
          <div className="text-white/70 text-sm">Source</div>
          <input value={source} onChange={e=>setSource(e.target.value)} className="w-full bg-white/10 rounded px-3 py-2" placeholder="Enter source city" />
        </div>
        <div>
          <div className="text-white/70 text-sm">Destination</div>
          <input value={destination} onChange={e=>setDestination(e.target.value)} className="w-full bg-white/10 rounded px-3 py-2" placeholder="Enter destination city" />
        </div>
        <button disabled={loading} onClick={()=>onSubmit && onSubmit({source,destination})} className="px-4 py-2 rounded-lg bg-[#30FF9B] text-black font-semibold transition-transform hover:-translate-y-0.5 disabled:opacity-60">
          {loading ? (
            <span className="inline-flex items-center gap-2"><span className="inline-block h-4 w-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></span> Optimizing...</span>
          ) : (
            'Optimize Route'
          )}
        </button>
      </div>
    </div>
  )
}