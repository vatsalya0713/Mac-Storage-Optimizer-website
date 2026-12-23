'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { AlertTriangle, RefreshCw } from 'lucide-react'

// Every reload is one server call and about a dozen database queries, so this
// is kept low enough for the free hosting and database plans.
const EVERY_MS = 5 * 60_000
/// Coming back to the tab reloads only when the numbers are older than this.
const STALE_MS = 60_000
/// Nobody has touched the page for this long: stop until someone does.
const IDLE_MS = 15 * 60_000

/// Keeps a page's numbers current: reloads its data every 5 minutes while the
/// tab is visible and in use, and when you come back to it. Filters,
/// sorting and scroll position stay as they are.
export function LiveStatus({ at }: { at: string }) {
  const router = useRouter()
  const [pending, start] = useTransition()
  const [now, setNow] = useState<number | null>(null)

  const loadedAt = useRef(0)
  useEffect(() => {
    loadedAt.current = Date.now()
  }, [at])

  useEffect(() => {
    let usedAt = Date.now()
    const load = (minAge: number) => {
      if (document.visibilityState !== 'visible' || !navigator.onLine) return
      if (Date.now() - loadedAt.current < minAge) return
      loadedAt.current = Date.now()
      start(() => router.refresh())
    }
    const used = () => {
      const wasIdle = Date.now() - usedAt > IDLE_MS
      usedAt = Date.now()
      if (wasIdle) load(STALE_MS)
    }
    // Looks at the age of the numbers once a minute; asks the server only
    // when they are 5 minutes old.
    const timer = setInterval(() => {
      if (Date.now() - usedAt <= IDLE_MS) load(EVERY_MS)
    }, 60_000)
    const shown = () => {
      if (document.visibilityState !== 'visible') return
      usedAt = Date.now()
      load(STALE_MS)
    }
    const events = ['pointerdown', 'pointermove', 'keydown', 'wheel'] as const
    events.forEach((e) => window.addEventListener(e, used, { passive: true }))
    document.addEventListener('visibilitychange', shown)
    return () => {
      clearInterval(timer)
      events.forEach((e) => window.removeEventListener(e, used))
      document.removeEventListener('visibilitychange', shown)
    }
  }, [router])

  useEffect(() => {
    setNow(Date.now())
    const tick = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(tick)
  }, [at])

  const seconds = now === null ? 0 : Math.max(0, Math.round((now - Date.parse(at)) / 1000))
  const late = seconds > 11 * 60
  return (
    <button
      onClick={() => start(() => router.refresh())}
      title="Reload now. Updates by itself every 5 minutes while you use the page."
      className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-400 hover:text-white tabular-nums"
    >
      <span className={`w-2 h-2 rounded-full ${late ? 'bg-amber-400' : 'bg-emerald-400'}`} />
      {late ? 'Paused' : 'Updated'} {seconds < 5 ? 'just now' : seconds < 120 ? `${seconds}s ago` : `${Math.round(seconds / 60)}m ago`}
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
