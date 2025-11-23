import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-8 glass px-6 py-4 border-t border-white/10">
      <div className="mx-auto max-w-7xl flex items-center justify-between text-sm text-white/70">
        <div>© {new Date().getFullYear()} Smart Hydrogen System</div>
        <div className="flex gap-4">
          <span className="text-hydrogenGreen">Hydrogen-Powered SaaS</span>
          <span className="hidden md:inline">Renewable • Efficient • AI-driven</span>
        </div>
      </div>
    </footer>
  )
}