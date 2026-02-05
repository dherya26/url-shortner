import React, { useEffect, useState } from 'react'
import api from '../services/api'
import StatsCards from '../components/StatsCards'
import UrlTable from '../components/UrlTable'

export default function Dashboard({ showToast }) {
  const [stats, setStats] = useState({ totalUrls: 0, totalClicks: 0 })
  const [urls, setUrls] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    try {
      setLoading(true)
      const [sRes, uRes] = await Promise.all([api.get('/stats'), api.get('/urls')])
      setStats(sRes.data)
      setUrls(uRes.data || [])
    } catch (err) {
      showToast('Failed to fetch data', 'error')
    } finally { setLoading(false) }
  }

  useEffect(()=>{ fetchData() }, [])

  const handleDelete = async (id) => {
    try {
      await api.delete(`/urls/${id}`)
      setUrls(urls.filter(u => u._id !== id))
      showToast('Deleted')
    } catch { showToast('Delete failed', 'error') }
  }

  return (
    <div className="w-full max-w-6xl">
      <div className="mb-6"><StatsCards stats={stats} /></div>

      <div className="card">
        {loading ? (
          <div className="py-12 text-center">Loading...</div>
        ) : urls.length === 0 ? (
          <div className="py-12 text-center text-slate-500">You have no URLs yet. Shorten one on the home page.</div>
        ) : (
          <UrlTable urls={urls} onDelete={handleDelete} />
        )}
      </div>
    </div>
  )
}
