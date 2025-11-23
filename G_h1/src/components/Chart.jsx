import React from 'react'
import { LineChart, Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area } from 'recharts'

export default function Chart({ type='line', data=[], xKey='name', yKeys=['value'], colors=['#32E675'], animate=true }) {
  return (
    <div className="glass rounded-xl p-4 border border-white/20 h-64">
      <ResponsiveContainer width="100%" height="100%">
        {type==='line' && (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey={xKey} stroke="#9aa4b2" />
            <YAxis stroke="#9aa4b2" />
            <Tooltip />
            {yKeys.map((k,i)=>(
              <Line key={k} type="monotone" dataKey={k} stroke={colors[i%colors.length]} strokeWidth={2} dot={false} isAnimationActive={animate} animationDuration={800} animationEasing="ease-out" />
            ))}
          </LineChart>
        )}
        {type==='bar' && (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey={xKey} stroke="#9aa4b2" />
            <YAxis stroke="#9aa4b2" />
            <Tooltip />
            {yKeys.map((k,i)=>(
              <Bar key={k} dataKey={k} fill={colors[i%colors.length]} radius={[6,6,0,0]} isAnimationActive={animate} animationDuration={800} animationEasing="ease-out" />
            ))}
          </BarChart>
        )}
        {type==='area' && (
          <AreaChart data={data}>
            <defs>
              {yKeys.map((k,i)=>(
                <linearGradient key={k} id={`c${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors[i%colors.length]} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={colors[i%colors.length]} stopOpacity={0}/>
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey={xKey} stroke="#9aa4b2" />
            <YAxis stroke="#9aa4b2" />
            <Tooltip />
            {yKeys.map((k,i)=>(
              <Area key={k} type="monotone" dataKey={k} stroke={colors[i%colors.length]} fillOpacity={1} fill={`url(#c${i})`} isAnimationActive={animate} animationDuration={800} animationEasing="ease-out" />
            ))}
          </AreaChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}