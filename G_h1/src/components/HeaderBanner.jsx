import React from 'react'

export default function HeaderBanner() {
  return (
    <div className="relative glass hydrogen-header">
      <div className="relative mx-auto max-w-7xl px-6 py-6 flex items-center justify-between">
        <div>
          <div className="text-xs uppercase tracking-widest text-white/70">Renewable Energy Orchestration</div>
          <div className="text-lg md:text-2xl font-semibold text-hydrogenGreen">Admin Control Center</div>
        </div>
        <div className="hidden md:block h-10 w-10 rounded-full bg-hydrogenGreen blur-[2px]"></div>
      </div>
    </div>
  )
}