import React, { useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Header from './components/Header'

function RequireAuth({ children }) {
  const token = localStorage.getItem('token')
  if (!token) return <Navigate to="/auth" replace />
  return children
}

function AppContent({ toast }) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col gradient-animated">
      <Header onLogout={() => { localStorage.removeItem('token'); navigate('/') }} />
      <main className="flex-1 grid place-items-center px-4 py-12">
        <Routes>
          <Route path="/" element={<Landing showToast={AppContent.showToast} />} />
          <Route path="/auth" element={<Auth showToast={AppContent.showToast} />} />
          <Route path="/dashboard" element={<RequireAuth><Dashboard showToast={AppContent.showToast} /></RequireAuth>} />
        </Routes>
      </main>
      {toast && (
        <div className={`fixed bottom-8 right-8 px-4 py-3 rounded-md shadow-lg ${toast.type==='error'? 'bg-red-600 text-white' : 'bg-green-600 text-white'}`}>
          {toast.msg}
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [toast, setToast] = useState(null)

  AppContent.showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  return <AppContent toast={toast} />
}
