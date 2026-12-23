'use client'

import { useEffect, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { AlertTriangle, RefreshCw } from 'lucide-react'

const EVERY_MS = 30_000

/// Keeps a page's numbers current: reloads its data every 30 seconds while
/// the tab is visible, and at once when you come back to it. Filters,
/// sorting and scroll position stay as they are.
export function LiveStatus({ at }: { at: string }) {
  const router = useRouter()
  const [pending, start] = useTransition()
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const load = () => {
      if (document.visibilityState === 'visible' && navigator.onLine) start(() => router.refresh())
    }
    const reload = setInterval(load, EVERY_MS)
    document.addEventListener('visibilitychange', load)
    return () => {
      clearInterval(reload)
      document.removeEventListener('visibilitychange', load)
    }
  }, [router])

  useEffect(() => {
    setNow(Date.now())
    const tick = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(tick)
  }, [at])

  const seconds = now === null ? 0 : Math.max(0, Math.round((now - Date.parse(at)) / 1000))
  const late = seconds > 90
  return (
    <button
      onClick={() => start(() => router.refresh())}
      title="Reload now. Updates by itself every 30 seconds."
      className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-400 hover:text-white tabular-nums"
    >
      <span className={`w-2 h-2 rounded-full ${late ? 'bg-amber-400' : 'bg-emerald-400'}`} />
      {late ? 'Not updating' : 'Live'} · {seconds < 5 ? 'just now' : seconds < 120 ? `${seconds}s ago` : `${Math.round(seconds / 60)}m ago`}
      <RefreshCw className={`w-3.5 h-3.5 ${pending ? 'animate-spin' : ''}`} />
    </button>
  )
}

export function LoadProblems({ failed }: { failed: string[] }) {
  if (failed.length === 0) return null
  return (
    <div role="alert" className="flex gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-sm text-red-200">
      <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
      <p>
        Couldn&apos;t load: <strong>{failed.join(', ')}</strong>. Numbers that use {failed.length === 1 ? 'it' : 'them'} are
        incomplete right now, so don&apos;t read a 0 there as a real zero.
      </p>
    </div>
  )
}
