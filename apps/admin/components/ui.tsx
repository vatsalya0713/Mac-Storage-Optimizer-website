import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'

// Building blocks shared by the Dashboard and App Users pages.

export type Delta = { now: number; prev: number }

export const card = 'rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-sm'

export function num(n: number) {
  return n.toLocaleString('en-US')
}

export function pct(part: number, whole: number) {
  if (!whole) return '—'
  return `${((part / whole) * 100).toFixed(part > 0 && part / whole < 0.1 ? 1 : 0)}%`
}

export function Change({ delta, label = 'vs previous' }: { delta: Delta; label?: string }) {
  const { now, prev } = delta
  if (prev === 0 && now === 0) return <span className="inline-flex items-center gap-0.5 text-xs text-gray-500"><Minus className="w-3 h-3" /> no change</span>
  if (prev === 0) return <span className="inline-flex items-center gap-0.5 text-xs text-emerald-400"><ArrowUpRight className="w-3 h-3" /> none before</span>
  const change = ((now - prev) / prev) * 100
  const up = change >= 0
  return (
    <span className={`inline-flex items-center gap-0.5 text-xs ${up ? 'text-emerald-400' : 'text-red-400'}`}>
      {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
      {Math.abs(change).toFixed(0)}% {label}
    </span>
  )
}

export function Kpi({ label, value, icon: Icon, tint, delta, deltaLabel, hint, help, href, failed }: { label: string; value: string; icon: any; tint: string; delta?: Delta; deltaLabel?: string; hint?: string; help?: string; href?: string; failed?: boolean }) {
  const body = (
    <div className={`${card} p-5 h-full transition-colors ${href ? 'hover:border-white/25 hover:bg-white/[0.06]' : ''}`}>
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">{label}</p>
        <span className={`p-2 rounded-lg ${tint}`}>
          <Icon className="w-4 h-4" />
        </span>
      </div>
      <p className="text-3xl font-bold mt-3 tracking-tight">{failed ? '—' : value}</p>
      <div className="mt-1.5 min-h-[18px]">{failed ? <span className="text-xs text-red-300">Couldn&apos;t load</span> : delta ? <Change delta={delta} label={deltaLabel} /> : <span className="text-xs text-gray-500">{hint}</span>}</div>
      {help && <p className="text-xs text-gray-500 mt-3 pt-3 border-t border-white/5 leading-relaxed">{help}</p>}
    </div>
  )
  return href ? <Link prefetch={false} href={href}>{body}</Link> : body
}

export function SectionTitle({ title, href, linkText = 'View all' }: { title: string; href?: string; linkText?: string }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-base font-semibold">{title}</h3>
      {href && (
        <Link prefetch={false} href={href} className="text-xs text-purple-400 hover:text-purple-300 inline-flex items-center gap-1">
          {linkText} <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  )
}

/// Row of links that behave like a segmented control.
export function Segments({ items }: { items: { label: string; href: string; active: boolean }[] }) {
  return (
    <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
      {items.map((i) => (
        <Link prefetch={false}
          key={i.label}
          href={i.href}
          aria-current={i.active ? 'page' : undefined}
          className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${i.active ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
        >
          {i.label}
        </Link>
      ))}
    </div>
  )
}
