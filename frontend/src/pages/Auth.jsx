import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function Auth({ showToast }) {
  const [isRegister, setIsRegister] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isRegister) {
      if (!name || !email || !password) return showToast('Fill all fields', 'error')
    } else {
      if (!email || !password) return showToast('Fill all fields', 'error')
    }
    try {
      setLoading(true)
      const endpoint = isRegister ? '/auth/register' : '/auth/login'
      const payload = isRegister ? { name, email, password } : { email, password }
      const res = await api.post(endpoint, payload)
      const token = res.data.token
      if (token) {
        localStorage.setItem('token', token)
        showToast(isRegister ? 'Registered successfully' : 'Logged in')
        navigate('/dashboard')
      } else {
        showToast(res?.data?.message || 'Unexpected response', 'error')
      }
    } catch (err) {
      showToast(err?.response?.data?.error || err?.response?.data?.message || 'Request failed', 'error')
    } finally { setLoading(false) }
  }

  return (
    <div className="w-full max-w-md fade-in slide-up">
      <div className="card glass">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{isRegister ? 'Create account' : 'Login'}</h2>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {isRegister && (
            <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Full name" className="w-full p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition" />
          )}
          <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="w-full p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition" />
          <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition" />
          <button type="submit" disabled={loading} className="w-full bg-primary text-white p-3 rounded-xl shadow-sm hover:shadow-md transition">{loading? (isRegister? 'Creating...' : 'Logging...') : (isRegister ? 'Register' : 'Login')}</button>
        </form>
        <p className="text-sm text-slate-600 mt-4">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button type="button" onClick={()=>setIsRegister(!isRegister)} className="text-primary hover:underline transition-colors">
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </div>
    </div>
  )
}
