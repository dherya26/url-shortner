import React, { useState } from 'react'
import { motion } from 'framer-motion'
import api from '../services/api'

export default function Landing({ showToast }) {
  const [longUrl, setLongUrl] = useState('')
  const [shortUrl, setShortUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleShorten = async () => {
    if (!longUrl) return showToast('Please provide a URL', 'error')
    try {
      setLoading(true)
      const res = await api.post('/shorten', { originalUrl: longUrl })
      const short = res.data.shortUrl || (res.data.shortCode ? `${api.defaults.baseURL.replace(/\/$/, '')}/${res.data.shortCode}` : null)
      setShortUrl(short || res.data)
      showToast('URL shortened')
    } catch (err) {
      showToast(err?.response?.data?.error || err?.response?.data?.message || 'Failed to shorten', 'error')
    } finally { setLoading(false) }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl)
      setCopied(true)
      showToast('Copied to clipboard')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      showToast('Copy failed', 'error')
    }
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4">
      {/* Hero with SVG background shapes */}
      <div className="relative py-12 md:py-20">
        <svg className="absolute -z-10 inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 560">
          <defs>
            <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#6366f1" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.10" />
            </linearGradient>
          </defs>
          <circle cx="220" cy="120" r="120" fill="url(#g1)" />
          <circle cx="1220" cy="160" r="160" fill="url(#g1)" />
          <circle cx="760" cy="420" r="140" fill="url(#g1)" />
        </svg>

        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-violet-500"
          >
            Shorten links. Track clicks.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-3 text-slate-600"
          >
            Simple, fast, and built for modern teams.
          </motion.p>
        </div>
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="card glass"
      >
        {/* URL input with icon */}
        <div className="mt-2 flex flex-col sm:flex-row gap-3 items-stretch">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔗</span>
            <input
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              placeholder="Paste a long URL here"
              className="w-full pl-9 rounded-2xl border border-slate-200 p-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* CTA button with hover lift */}
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleShorten}
            disabled={loading}
            className="bg-gradient-to-r from-blue-500 to-violet-500 text-white px-6 py-3 rounded-2xl shadow-lg btn-lift"
          >
            {loading ? 'Shortening…' : 'Shorten URL'}
          </motion.button>
        </div>

        {/* Result area */}
        {shortUrl && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-6 bg-white/70 p-4 rounded-2xl flex items-center gap-3 border border-slate-100 backdrop-blur"
          >
            <input className="flex-1 bg-transparent outline-none" value={shortUrl} readOnly />
            <div className="flex items-center gap-2">
              <button onClick={handleCopy} className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition">
                Copy
              </button>
              {copied && <span className="checkmark" aria-label="Copied" />}
            </div>
          </motion.div>
        )}

        <p className="text-sm text-slate-500 mt-4">Login to track clicks & manage links — <a className="text-primary font-medium" href="/auth">Login</a></p>
      </motion.div>
    </div>
  )
}
