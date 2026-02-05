import React from 'react'

export default function StatsCards({ stats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="p-4 bg-white rounded-lg shadow flex flex-col">
        <div className="text-sm text-slate-500">Total URLs</div>
        <div className="text-2xl font-semibold mt-2">{stats.totalUrls ?? 0}</div>
      </div>
      <div className="p-4 bg-white rounded-lg shadow flex flex-col">
        <div className="text-sm text-slate-500">Total Clicks</div>
        <div className="text-2xl font-semibold mt-2">{stats.totalClicks ?? 0}</div>
      </div>
    </div>
  )
}
