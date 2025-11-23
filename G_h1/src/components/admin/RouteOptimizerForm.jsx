import React, { useState } from 'react'

export default function RouteOptimizerForm({ defaults, onOptimize }) {
  const [cost, setCost] = useState(defaults.cost)
  const [time, setTime] = useState(defaults.time)
  const [weather, setWeather] = useState(defaults.weather)
  const [traffic, setTraffic] = useState(defaults.traffic)
  const score = Math.round((100 - cost) * 0.3 + (10 - Math.min(time,10)) * 10 * 0.3 + (weather==='Clear'?30:weather==='Rain'?20:15) + (traffic==='Low'?20:traffic==='Moderate'?12:6))
  return (
    <div className="glass rounded-xl p-4 border border-white/20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="text-white/70 text-sm">Cost</div>
          <input type="range" min="0" max="100" value={cost} onChange={e=>setCost(Number(e.target.value))} className="w-full" />
          <div className="text-white/60 text-xs">{cost}</div>
        </div>
        <div>
          <div className="text-white/70 text-sm">Time (h)</div>
          <input type="number" min="1" max="24" value={time} onChange={e=>setTime(Number(e.target.value))} className="w-full bg-white/10 rounded px-2 py-1" />
        </div>
        <div>
          <div className="text-white/70 text-sm">Weather</div>
          <select value={weather} onChange={e=>setWeather(e.target.value)} className="w-full bg-white/10 rounded px-2 py-1">
            <option>Clear</option>
            <option>Rain</option>
            <option>Snow</option>
          </select>
        </div>
        <div>
          <div className="text-white/70 text-sm">Traffic</div>
          <select value={traffic} onChange={e=>setTraffic(e.target.value)} className="w-full bg-white/10 rounded px-2 py-1">
            <option>Low</option>
            <option>Moderate</option>
            <option>High</option>
          </select>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="text-white/70">Optimizer Score</div>
        <div className="text-neon text-2xl font-semibold">{score}</div>
      </div>
      <button onClick={()=>onOptimize && onOptimize({cost,time,weather,traffic,score})} className="mt-4 px-4 py-2 rounded-lg bg-neon text-black">Optimize Route</button>
    </div>
  )
}