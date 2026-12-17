'use client'

import { useState } from 'react'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts'

export type TrendRow = { label: string; downloads: number; installs: number; sales: number; revenue: number }

const tooltipStyle = {
  background: '#111',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 12,
  fontSize: 12,
}

const SERIES = [
  { id: 'downloads', name: 'Downloads', color: '#60a5fa' },
  { id: 'installs', name: 'New installs', color: '#a855f7' },
  { id: 'sales', name: 'Sales', color: '#f59e0b' },
  { id: 'revenue', name: 'Revenue', color: '#10b981' },
] as const

type SeriesId = (typeof SERIES)[number]['id']

// One chart for the four daily numbers; the tabs pick which one is drawn.
export function TrendChart({ data }: { data: TrendRow[] }) {
  const [active, setActive] = useState<SeriesId>('downloads')
  const series = SERIES.find((s) => s.id === active)!
  const total = data.reduce((acc, d) => acc + d[active], 0)
  const money = active === 'revenue'

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-black/30 border border-white/5">
          {SERIES.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${active === s.id ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-gray-200'}`}
            >
              <span className="inline-block w-2 h-2 rounded-full mr-1.5 align-middle" style={{ background: s.color }} />
              {s.name}
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-400">
          Total <span className="text-white font-semibold">{money ? `$${total.toFixed(2)}` : total.toLocaleString('en-US')}</span>
        </p>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        {money ? (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="label" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={16} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} width={48} />
            <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: '#e5e7eb' }} formatter={(v) => [`$${Number(v).toFixed(2)}`, 'Revenue']} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
            <Bar dataKey="revenue" fill={series.color} radius={[4, 4, 0, 0]} name="Revenue" />
          </BarChart>
        ) : (
          <AreaChart data={data}>
            <defs>
              <linearGradient id={`fill-${active}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={series.color} stopOpacity={0.35} />
                <stop offset="100%" stopColor={series.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="label" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={16} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} width={36} />
            <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: '#e5e7eb' }} />
            <Area type="monotone" dataKey={active} stroke={series.color} strokeWidth={2} fill={`url(#fill-${active})`} name={series.name} />
          </AreaChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}

// Pro vs Family share of paid keys.
export function PlanDonut({ pro, family }: { pro: number; family: number }) {
  const total = pro + family
  const data = total
    ? [
        { name: 'Pro', value: pro, color: '#a855f7' },
        { name: 'Family', value: family, color: '#10b981' },
      ]
    : [{ name: 'None', value: 1, color: 'rgba(255,255,255,0.08)' }]
  return (
    <div className="relative h-[150px] w-[150px] flex-shrink-0">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" innerRadius={50} outerRadius={70} paddingAngle={total ? 3 : 0} stroke="none" isAnimationActive={false}>
            {data.map((d) => (
              <Cell key={d.name} fill={d.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-2xl font-bold">{total}</span>
        <span className="text-[11px] text-gray-500">paid keys</span>
      </div>
    </div>
  )
}
