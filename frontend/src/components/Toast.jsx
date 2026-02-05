import React from 'react'

export default function Toast({ message, type }) {
  if (!message) return null
  return (
    <div className={`fixed bottom-6 right-6 px-4 py-3 rounded-md shadow-lg ${type==='error'? 'bg-red-600 text-white' : 'bg-green-600 text-white'}`}>
      {message}
    </div>
  )
}
