import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header({ onLogout }) {
  const loc = useLocation()
  const token = localStorage.getItem('token')
  return (
    <header className="w-full border-b bg-white/60 backdrop-blur sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-indigo-400 flex items-center justify-center text-white font-bold">US</div>
          <div className="hidden md:block">
            <div className="font-semibold">URL Shortener</div>
            <div className="text-xs text-slate-500">Fast & secure links</div>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          {token && (
            <>
              <Link to="/dashboard" className={`px-3 py-2 rounded-md ${loc.pathname==='/dashboard' ? 'bg-slate-100' : 'hover:bg-slate-50'}`}>Dashboard</Link>
              <button onClick={onLogout} className="px-3 py-2 rounded-md border">Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
