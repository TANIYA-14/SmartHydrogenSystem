import React from 'react'

export default function Hero() {
  return (
    <div className="relative rounded-2xl overflow-hidden glass hydrogen-hero">
      <div className="relative p-10">
        <div className="text-sm uppercase tracking-widest text-white/70">The Green Hydrogen Revolution</div>
        <div className="mt-2 text-3xl md:text-4xl font-semibold">AI Orchestrated Smart Hydrogen System</div>
        <div className="mt-3 text-white/80">Real-time optimization of production, transport, and market operations</div>
        <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neon text-black">Explore Dashboard</div>
      </div>
    </div>
  )
}