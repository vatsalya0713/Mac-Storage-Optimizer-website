'use client'

import { useState, useTransition } from 'react'
import { CheckCircle2, AlertTriangle, XCircle, MinusCircle, PlugZap, Loader2, Copy, Check as Tick } from 'lucide-react'
import { card } from '@/components/ui'
import type { Check } from '@/lib/connectionChecks'
import { testConnections } from './actions'

type Report = Awaited<ReturnType<typeof testConnections>>

const LOOK = {
  ok: { icon: CheckCircle2, color: 'text-emerald-400', word: 'Working' },
  warn: { icon: AlertTriangle, color: 'text-amber-400', word: 'Check' },
  fail: { icon: XCircle, color: 'text-red-400', word: 'Problem' },
  skip: { icon: MinusCircle, color: 'text-gray-500', word: 'Not tested' },
} as const

const time = (iso: string) => new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'medium' })

function Row({ check }: { check: Check }) {
  const { icon: Icon, color, word } = LOOK[check.status]
  return (
    <li className="flex gap-3 px-5 py-4">
      <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${color}`} aria-hidden />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <p className="text-sm font-medium text-gray-100">{check.label}</p>
          <span className={`text-xs font-medium ${color}`}>{word}</span>
        </div>
        <p className="text-sm text-gray-400 mt-0.5 break-words">{check.detail}</p>
        {check.fix && check.status !== 'ok' && <p className="text-sm text-gray-200 mt-2 break-words">To fix: {check.fix}</p>}
      </div>
    </li>
  )
}

export default function ConnectionsClient() {
  const [report, setReport] = useState<Report | null>(null)
  const [error, setError] = useState(false)
  const [copied, setCopied] = useState(false)
  const [running, start] = useTransition()

  const run = () =>
    start(async () => {
      setError(false)
      setCopied(false)
      try {
        setReport(await testConnections())
      } catch {
        setReport(null)
        setError(true)
      }
    })

  const checks = report?.checks ?? []
  const count = (s: Check['status']) => checks.filter((c) => c.status === s).length
  const problems = count('fail')
  const groups = [...new Set(checks.map((c) => c.group))]

  const copy = async () => {
    if (!report) return
    const lines = checks.map((c) => `[${LOOK[c.status].word}] ${c.group} / ${c.label}: ${c.detail}${c.fix && c.status !== 'ok' ? ` To fix: ${c.fix}` : ''}`)
    await navigator.clipboard.writeText([`Connection test, ${time(report.at)}`, ...lines].join('\n'))
    setCopied(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold">Connection Test</h2>
          <p className="text-gray-400 text-sm mt-1">
            Checks the website, payments, licenses, email, app download and this panel. It sends no email, makes no payment and never shows a key.
          </p>
        </div>
        <button
          onClick={run}
          disabled={running}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-sm font-semibold hover:bg-gray-200 disabled:opacity-60 transition-colors"
        >
          {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <PlugZap className="w-4 h-4" />}
          {running ? 'Testing…' : report ? 'Test again' : 'Test all connections'}
        </button>
      </div>

      <div aria-live="polite" className="space-y-6">
        {error && (
          <p className="rounded-2xl p-5 text-sm bg-red-500/10 border border-red-500/20 text-red-200">
            The test could not run. Reload the page and try again. If it keeps failing, this panel may have lost its own database connection: check SUPABASE_SERVICE_ROLE_KEY in the admin project.
          </p>
        )}

        {report && (
          <>
            <div className={`${card} p-5 flex flex-wrap items-center justify-between gap-4`}>
              <div>
                <p className={`text-lg font-semibold ${problems ? 'text-red-300' : count('warn') + count('skip') ? 'text-amber-300' : 'text-emerald-300'}`}>
                  {problems ? `${problems} ${problems === 1 ? 'problem' : 'problems'} to fix` : count('warn') + count('skip') ? 'No problems, but a few things to check' : 'Everything is connected'}
                </p>
                <p className="text-sm text-gray-400 mt-0.5">
                  {count('ok')} working, {count('warn')} to check, {count('skip')} not tested. {time(report.at)}
                  {report.commit && `. Website version ${report.commit}`}
                </p>
              </div>
              <button onClick={copy} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm text-gray-200 bg-white/5 hover:bg-white/10 transition-colors">
                {copied ? <Tick className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy report'}
              </button>
            </div>

            <div className={`grid gap-6 lg:grid-cols-2 items-start ${running ? 'opacity-50' : ''}`}>
              {groups.map((g) => (
                <section key={g} className={`${card} overflow-hidden`}>
                  <h3 className="px-5 py-4 text-base font-semibold border-b border-white/10">{g}</h3>
                  <ul className="divide-y divide-white/5">
                    {checks.filter((c) => c.group === g).map((c) => <Row key={c.id} check={c} />)}
                  </ul>
                </section>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
