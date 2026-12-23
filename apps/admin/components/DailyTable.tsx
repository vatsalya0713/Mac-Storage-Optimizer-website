'use client'

import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react'
import { card } from '@/components/ui'

/// How a column adds up when days are grouped into weeks or months:
/// 'sum' for counts, 'avg' for people (the same person is active on many
/// days, so adding days up would count them again and again).
export type DailyColumn =
  | { key: string; label: string; kind: 'int' | 'usd'; color: string; agg?: 'sum' | 'avg' }
  | { key: string; label: string; kind: 'pct'; num: string; den: string }

/// `day` is YYYY-MM-DD, or YYYY-MM-DDTHH when the rows are hours. UTC.
export type DailyRow = { day: string } & Record<string, number | string | null>

type Group = 'day' | 'week' | 'month'
type Shown = { id: string; label: string; values: Record<string, number | null> }

const GROUPS: { id: Group; label: string }[] = [
  { id: 'day', label: 'Day' },
  { id: 'week', label: 'Week' },
  { id: 'month', label: 'Month' },
]
const FIRST_ROWS = 14

const toDate = (day: string) => new Date(day.length > 10 ? `${day}:00:00Z` : `${day}T00:00:00Z`)
const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-US', { timeZone: 'UTC', ...o })

function groupOf(day: string, group: Group): { id: string; label: string } {
  const d = toDate(day)
  if (day.length > 10) return { id: day, label: `${day.slice(11)}:00` }
  if (group === 'month') return { id: day.slice(0, 7), label: fmt(d, { month: 'long', year: 'numeric' }) }
  if (group === 'week') {
    const monday = new Date(d.getTime() - ((d.getUTCDay() + 6) % 7) * 86_400_000)
    return { id: monday.toISOString().slice(0, 10), label: `Week of ${fmt(monday, { month: 'short', day: 'numeric' })}` }
  }
  return { id: day, label: fmt(d, { weekday: 'short', month: 'short', day: 'numeric' }) }
}

function combine(rows: DailyRow[], columns: DailyColumn[]): Record<string, number | null> {
  const out: Record<string, number | null> = {}
  for (const c of columns) {
    if (c.kind === 'pct') continue
    const values = rows.map((r) => r[c.key]).filter((v): v is number => typeof v === 'number')
    const total = values.reduce((a, b) => a + b, 0)
    out[c.key] = values.length === 0 ? null : c.agg === 'avg' ? Math.round((total / values.length) * 10) / 10 : total
  }
  for (const c of columns) {
    if (c.kind === 'pct') out[c.key] = out[c.den] ? ((out[c.num] ?? 0) / out[c.den]!) * 100 : null
  }
  return out
}

function show(c: DailyColumn, v: number | null) {
  if (v === null) return '—'
  if (c.kind === 'usd') return `$${v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  if (c.kind === 'pct') return `${v.toFixed(1)}%`
  return v.toLocaleString('en-US')
}

/// Numbers per day with sortable columns, day/week/month grouping and
/// "only days with …" filters. Everything is already loaded, so it all
/// happens in the browser at once.
export function DailyTable({ title, note, rows, columns, only }: { title: string; note?: string; rows: DailyRow[]; columns: DailyColumn[]; only: { key: string; label: string }[] }) {
  const hourly = (rows[0]?.day.length ?? 0) > 10
  const [group, setGroup] = useState<Group>('day')
  const [filter, setFilter] = useState('')
  const [sort, setSort] = useState<{ key: string; desc: boolean }>({ key: 'day', desc: true })
  const [expanded, setExpanded] = useState(false)

  const shown = useMemo(() => {
    const groups = new Map<string, { label: string; rows: DailyRow[] }>()
    for (const r of rows) {
      const { id, label } = groupOf(r.day, group)
      const g = groups.get(id) ?? { label, rows: [] }
      g.rows.push(r)
      groups.set(id, g)
    }
    const list: Shown[] = [...groups].map(([id, g]) => ({ id, label: g.label, values: combine(g.rows, columns) }))
    return list
      .filter((r) => !filter || (r.values[filter] ?? 0) > 0)
      .sort((a, b) => {
        const byDay = a.id < b.id ? -1 : a.id > b.id ? 1 : 0
        if (sort.key === 'day') return sort.desc ? -byDay : byDay
        const x = a.values[sort.key]
        const y = b.values[sort.key]
        // Empty values stay at the bottom either way; ties show newest first.
        if (x === null || y === null) return x === y ? -byDay : x === null ? 1 : -1
        return (sort.desc ? y - x : x - y) || -byDay
      })
  }, [rows, columns, group, filter, sort])

  const max = useMemo(() => {
    const m: Record<string, number> = {}
    for (const c of columns) m[c.key] = Math.max(0, ...shown.map((r) => r.values[c.key] ?? 0))
    return m
  }, [shown, columns])
  const totals = useMemo(() => {
    const ids = new Set(shown.map((r) => r.id))
    return combine(rows.filter((r) => ids.has(groupOf(r.day, group).id)), columns)
  }, [rows, shown, columns, group])

  const visible = expanded ? shown : shown.slice(0, FIRST_ROWS)
  const unit = hourly ? 'hour' : group

  function header(key: string, label: string, align: string) {
    const active = sort.key === key
    const Icon = !active ? ChevronsUpDown : sort.desc ? ArrowDown : ArrowUp
    return (
      <th key={key} className={`py-2.5 px-3 font-medium ${align}`} aria-sort={active ? (sort.desc ? 'descending' : 'ascending') : 'none'}>
        <button
          onClick={() => setSort(active ? { key, desc: !sort.desc } : { key, desc: true })}
          className={`inline-flex items-center gap-1 whitespace-nowrap hover:text-white ${active ? 'text-white' : ''}`}
        >
          {label} <Icon className={`w-3 h-3 ${active ? '' : 'opacity-40'}`} />
        </button>
      </th>
    )
  }

  const chip = (on: boolean) =>
    `px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${on ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-gray-200'}`

  return (
    <div className={`${card} p-5`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-semibold">{title}</h3>
          {note && <p className="text-xs text-gray-500 mt-0.5">{note}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-black/30 border border-white/5" role="group" aria-label="Show">
            {[{ key: '', label: `All ${unit}s` }, ...only].map((o) => (
              <button key={o.key} aria-pressed={filter === o.key} onClick={() => setFilter(o.key)} className={chip(filter === o.key)}>
                {o.label}
              </button>
            ))}
          </div>
          {!hourly && (
            <div className="flex gap-1 p-1 rounded-xl bg-black/30 border border-white/5" role="group" aria-label="Group by">
              {GROUPS.map((g) => (
                <button key={g.id} aria-pressed={group === g.id} onClick={() => setGroup(g.id)} className={chip(group === g.id)}>
                  {g.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="overflow-x-auto -mx-3">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-500 border-b border-white/10">
              {header('day', hourly ? 'Hour (UTC)' : 'Date', 'text-left')}
              {columns.map((c) => header(c.key, c.kind !== 'pct' && c.agg === 'avg' && group !== 'day' ? `${c.label} (avg/day)` : c.label, 'text-right'))}
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={r.id} className="border-b border-white/5 hover:bg-white/[0.03]">
                <td className="py-2.5 px-3 text-gray-300 whitespace-nowrap">{r.label}</td>
                {columns.map((c) => {
                  const v = r.values[c.key]
                  return (
                    <td key={c.key} className={`py-2.5 px-3 text-right tabular-nums ${v ? 'text-gray-100' : 'text-gray-600'}`}>
                      {show(c, v)}
                      {c.kind !== 'pct' && (
                        <span className="block h-1 mt-1 ml-auto w-20 rounded-full bg-white/5 overflow-hidden" aria-hidden>
                          <span className="block h-full rounded-full ml-auto" style={{ width: `${max[c.key] ? ((v ?? 0) / max[c.key]) * 100 : 0}%`, background: c.color }} />
                        </span>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
            {shown.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="py-10 text-center text-gray-500">No {unit}s match this filter.</td>
              </tr>
            )}
          </tbody>
          {shown.length > 0 && (
            <tfoot>
              <tr className="font-semibold">
                <td className="py-3 px-3 whitespace-nowrap">Total · {shown.length} {unit}{shown.length === 1 ? '' : 's'}</td>
                {columns.map((c) => (
                  <td key={c.key} className="py-3 px-3 text-right tabular-nums whitespace-nowrap">
                    {show(c, totals[c.key])}
                    {c.kind !== 'pct' && c.agg === 'avg' && totals[c.key] !== null && <span className="text-xs font-normal text-gray-500"> avg</span>}
                  </td>
                ))}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
      {shown.length > FIRST_ROWS && (
        <button onClick={() => setExpanded(!expanded)} className="mt-3 text-xs text-purple-400 hover:text-purple-300">
          {expanded ? 'Show less' : `Show all ${shown.length} ${unit}s`}
        </button>
      )}
    </div>
  )
}
