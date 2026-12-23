'use client'

import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export type UsersDay = { label: string; free: number; pro: number; installs: number }

const VIEWS = {
  active: { name: 'Active users', bars: [{ key: 'free', name: 'Free', color: '#a855f7' }, { key: 'pro', name: 'Pro', color: '#f59e0b' }] },
  installs: { name: 'New installs', bars: [{ key: 'installs', name: 'New installs', color: '#60a5fa' }] },
} as const

export function UsersChart({ data }: { data: UsersDay[] }) {
  const [view, setView] = useState<keyof typeof VIEWS>('active')
  const { bars } = VIEWS[view]
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex gap-1 p-1 rounded-xl bg-black/30 border border-white/5">
          {(Object.keys(VIEWS) as (keyof typeof VIEWS)[]).map((id) => (
            <button
              key={id}
              aria-pressed={view === id}
              onClick={() => setView(id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${view === id ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-gray-200'}`}
            >
              {VIEWS[id].name}
            </button>
          ))}
        </div>
        <div className="flex gap-4 text-xs text-gray-400">
          {bars.map((b) => (
            <span key={b.key} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ background: b.color }} /> {b.name}
            </span>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={16} />
          <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} width={36} />
          <Tooltip
            contentStyle={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontSize: 12 }}
            labelStyle={{ color: '#e5e7eb' }}
            cursor={{ fill: 'rgba(255,255,255,0.04)' }}
          />
          {bars.map((b, i) => (
            <Bar key={b.key} dataKey={b.key} name={b.name} stackId="a" fill={b.color} radius={i === bars.length - 1 ? [4, 4, 0, 0] : 0} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
