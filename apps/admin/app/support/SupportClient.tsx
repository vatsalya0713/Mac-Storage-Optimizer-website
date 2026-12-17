'use client'

import { useState, useTransition } from 'react'
import { markRead, replyToSubmission } from './actions'
import { emailKey, resetActivations } from '../keys/actions'
import { Mail, MailOpen, ChevronDown, Send, RotateCcw, Loader2 } from 'lucide-react'
import { PaginatedSearch } from '@/components/PaginatedSearch'
import { FilterBar } from '@/components/FilterBar'
import { MSG_FILTER_DEFS, MSG_SORT_DEF } from '@/lib/filters'
import { formatDateTime } from '@/lib/formatDate'

const CATEGORY_STYLE: Record<string, string> = {
  general: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  support: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  bug: 'bg-red-500/10 text-red-400 border-red-500/20',
  suggestion: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
}

export default function SupportClient({
  submissions: initialSubmissions,
  page,
  pageSize,
  total,
}: {
  submissions: any[]
  page: number
  pageSize: number
  total: number
}) {
  const [submissions, setSubmissions] = useState(initialSubmissions)
  // New data from the server (search, filter, page change, refresh) replaces the local copy.
  const [lastServerData, setLastServerData] = useState(initialSubmissions)
  if (initialSubmissions !== lastServerData) {
    setLastServerData(initialSubmissions)
    setSubmissions(initialSubmissions)
  }
  const [expanded, setExpanded] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const [drafts, setDrafts] = useState<Record<string, { subject: string; body: string }>>({})
  const [notice, setNotice] = useState<{ id: string; ok: boolean; text: string } | null>(null)

  const firstName = (name: string) => (String(name ?? '').trim().split(/\s+/)[0] || 'there')
  const draftFor = (s: any) =>
    drafts[s.id] ?? { subject: 'Re: your message to MacDiskCleaner', body: `Hi ${firstName(s.name)},\n\n\n\nBest regards,\nMacDiskCleaner Support` }
  const setDraft = (id: string, d: { subject: string; body: string }) => setDrafts((prev) => ({ ...prev, [id]: d }))

  const sendReply = (s: any) => {
    const d = draftFor(s)
    if (!confirm(`Send this reply to ${s.email}?`)) return
    startTransition(async () => {
      const res = await replyToSubmission(s.id, d.subject, d.body)
      if (res.ok) {
        setNotice({ id: s.id, ok: true, text: `Reply sent to ${res.to}.` })
        setDrafts((prev) => { const next = { ...prev }; delete next[s.id]; return next })
        setSubmissions((prev) => prev.map((x) => (x.id === s.id ? { ...x, is_read: true } : x)))
      } else setNotice({ id: s.id, ok: false, text: `Reply not sent: ${res.error}` })
    })
  }

  const sendKey = (s: any, l: any) => {
    if (!confirm(`Email the license key ${l.key} to ${s.email}?`)) return
    startTransition(async () => {
      const res = await emailKey(l.id, s.email)
      setNotice(res.ok ? { id: s.id, ok: true, text: `License key emailed to ${res.to}.` } : { id: s.id, ok: false, text: `Key not sent: ${res.error}` })
    })
  }

  const freeSeats = (s: any, l: any) => {
    if (!confirm(`Free every Mac seat on ${l.key}? Pro turns off on the Mac(s) using it now, and the customer can activate the key on their new Mac.`)) return
    startTransition(async () => {
      await resetActivations(l.key)
      setSubmissions((prev) => prev.map((x) => (x.id === s.id ? { ...x, licenses: x.licenses.map((y: any) => (y.key === l.key ? { ...y, activeMacs: [] } : y)) } : x)))
      setNotice({ id: s.id, ok: true, text: `All Mac seats on ${l.key} are free. The customer can now activate it on their Mac.` })
    })
  }

  const toggleRead = (id: string, current: boolean) => {
    startTransition(async () => {
      await markRead(id, !current)
      setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, is_read: !current } : s)))
    })
  }

  return (
    <div className="space-y-6">
      <FilterBar filters={MSG_FILTER_DEFS} sort={MSG_SORT_DEF} />
      <PaginatedSearch placeholder="Search messages..." total={total} page={page} pageSize={pageSize} />

      <div className="space-y-3">
        {submissions.map((s) => {
          const isOpen = expanded === s.id
          return (
            <div key={s.id} className={`border rounded-2xl bg-white/5 backdrop-blur-sm overflow-hidden transition-colors ${s.is_read ? 'border-white/10' : 'border-purple-500/30'}`}>
              <button
                onClick={() => setExpanded(isOpen ? null : s.id)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
              >
                <div className="flex items-center gap-4 min-w-0">
                  {s.is_read ? (
                    <MailOpen className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  ) : (
                    <Mail className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="font-medium text-gray-200 truncate">{s.name} <span className="text-gray-500 font-normal">— {s.email}</span></p>
                    <p className="text-xs text-gray-500 mt-0.5">{formatDateTime(s.created_at)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  {s.licenses?.length > 0 ? (
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium border bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                      {s.licenses.some((l: any) => l.macs > 1) ? 'Family customer' : 'Pro customer'}
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium border bg-white/5 text-gray-400 border-white/10">No purchase</span>
                  )}
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border capitalize ${CATEGORY_STYLE[s.category] || ''}`}>
                    {s.category}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5">
                  <p className="text-sm text-gray-300 whitespace-pre-wrap bg-black/20 rounded-xl p-4 border border-white/5">{s.message}</p>
                  {s.licenses?.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {s.licenses.map((l: any) => (
                        <div key={l.key} className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <a href={`/keys/${l.id}`} className="font-mono text-gray-200 hover:text-purple-300">{l.key} ›</a>
                            <span className="text-gray-500">
                              {l.macs > 1 ? `Family · ${l.macs} Macs` : 'Pro · 1 Mac'} · bought {formatDateTime(l.created_at)}
                              {l.revoked ? ' · revoked' : ''}
                            </span>
                          </div>
                          {l.email && l.email.toLowerCase() !== String(s.email).toLowerCase() && (
                            <p className="mt-1.5 text-amber-300/80">Bought with another email: {l.email}</p>
                          )}
                          <p className="mt-1.5 text-gray-400">
                            Macs using it now: {l.activeMacs.length} of {l.macs}
                            {l.activeMacs.length > 0 && ` (${l.activeMacs.map((m: any) => `${m.name || 'unnamed Mac'}${m.since ? `, since ${formatDateTime(m.since)}` : ''}`).join('; ')})`}
                          </p>
                          {!l.revoked && (
                            <div className="flex flex-wrap items-center gap-2 mt-2.5">
                              <button onClick={() => sendKey(s, l)} disabled={isPending} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-purple-500/40 text-gray-200 disabled:opacity-50">
                                <Mail className="w-3.5 h-3.5" /> Email key to {s.email}
                              </button>
                              {l.activeMacs.length > 0 && (
                                <button onClick={() => freeSeats(s, l)} disabled={isPending} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-amber-500/40 text-gray-200 disabled:opacity-50">
                                  <RotateCcw className="w-3.5 h-3.5" /> Free Mac seats
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 space-y-2">
                    <input
                      value={draftFor(s).subject}
                      onChange={(e) => setDraft(s.id, { ...draftFor(s), subject: e.target.value })}
                      maxLength={150}
                      className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500/50"
                      aria-label="Reply subject"
                    />
                    <textarea
                      value={draftFor(s).body}
                      onChange={(e) => setDraft(s.id, { ...draftFor(s), body: e.target.value })}
                      rows={7}
                      maxLength={6000}
                      className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500/50"
                      aria-label="Reply message"
                    />
                  </div>

                  {notice && notice.id === s.id && (
                    <p className={`mt-2 text-xs ${notice.ok ? 'text-emerald-400' : 'text-red-400'}`}>{notice.text}</p>
                  )}

                  <div className="flex flex-wrap items-center gap-4 mt-3">
                    <button
                      onClick={() => sendReply(s)}
                      disabled={isPending}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-black text-xs font-semibold hover:bg-gray-200 disabled:opacity-50"
                    >
                      {isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />} Send reply
                    </button>
                    <a
                      href={`mailto:${s.email}?subject=${encodeURIComponent(draftFor(s).subject)}&body=${encodeURIComponent(draftFor(s).body)}`}
                      className="text-xs font-medium text-purple-400 hover:text-purple-300"
                    >
                      Open in mail app
                    </a>
                    <button
                      onClick={() => toggleRead(s.id, s.is_read)}
                      disabled={isPending}
                      className="text-xs font-medium text-gray-400 hover:text-white"
                    >
                      Mark as {s.is_read ? 'unread' : 'read'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })}

        {submissions.length === 0 && (
          <div className="text-center py-12 text-gray-500 text-sm border border-white/10 rounded-2xl bg-white/5">
            No messages found.
          </div>
        )}
      </div>
    </div>
  )
}
