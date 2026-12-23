'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { SlidersHorizontal, X } from 'lucide-react'

import type { FilterDef } from '@/lib/filters'

/// Dropdown filters and sort for admin data pages. Each choice is written to
/// the URL (?status=revoked&sort=oldest&page=1), so the server component
/// filters in the database and the view can be bookmarked or shared.
/// An empty value means "all" and removes the parameter.
export function FilterBar({ filters, sort }: { filters: FilterDef[]; sort?: FilterDef }) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const all = sort ? [...filters, sort] : filters
  const active = filters.filter((f) => searchParams.get(f.param))

  function set(param: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set(param, value)
    else params.delete(param)
    params.set('page', '1')
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  function clear() {
    const params = new URLSearchParams(searchParams.toString())
    for (const f of all) params.delete(f.param)
    params.set('page', '1')
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const select =
    'bg-white/5 border border-white/10 rounded-lg pl-3 pr-8 py-1.5 text-xs text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500/40 appearance-none cursor-pointer'

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 mr-1">
        <SlidersHorizontal className="w-3.5 h-3.5" /> Filter
      </span>
      {all.map((f) => {
        const current = searchParams.get(f.param) ?? ''
        const isSort = f === sort
        return (
          <label key={f.param} className="relative inline-flex items-center">
            <span className="sr-only">{f.label}</span>
            <select
              value={current}
              onChange={(e) => set(f.param, e.target.value)}
              className={`${select} ${current && !isSort ? 'border-purple-500/40 bg-purple-500/10' : ''}`}
            >
              <option value="">{isSort ? `${f.label}: ${f.allLabel ?? 'Newest first'}` : `${f.label}: ${f.allLabel ?? 'All'}`}</option>
              {f.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {f.label}: {o.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2.5 text-gray-500 text-[10px]">▾</span>
          </label>
        )
      })}
      {(active.length > 0 || (sort && searchParams.get(sort.param))) && (
        <button onClick={clear} className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-white px-2 py-1.5">
          <X className="w-3.5 h-3.5" /> Clear
        </button>
      )}
    </div>
  )
}
