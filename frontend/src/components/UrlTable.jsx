import React from 'react'

export default function UrlTable({ urls, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full table-auto">
        <thead>
          <tr className="text-left text-sm text-slate-500">
            <th className="px-4 py-3">Original URL</th>
            <th className="px-4 py-3">Short URL</th>
            <th className="px-4 py-3">Clicks</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {urls.map(u => (
            <tr key={u._id} className="border-t">
              <td className="px-4 py-3 max-w-xl truncate">{u.originalUrl}</td>
              <td className="px-4 py-3 text-primary"><a href={u.shortUrl || u.url} target="_blank" rel="noreferrer">{u.shortUrl || u.url}</a></td>
              <td className="px-4 py-3">{u.clicks || 0}</td>
              <td className="px-4 py-3"><button onClick={()=>onDelete(u._id)} className="text-red-600">Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
