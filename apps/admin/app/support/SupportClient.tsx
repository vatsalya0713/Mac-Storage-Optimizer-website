'use client'

import { useState, useTransition } from 'react'
import { markRead } from './actions'
import { Mail, MailOpen, ChevronDown } from 'lucide-react'
import { PaginatedSearch } from '@/components/PaginatedSearch'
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
  const [expanded, setExpanded] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const toggleRead = (id: string, current: boolean) => {
    startTransition(async () => {
      await markRead(id, !current)
      setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, is_read: !current } : s)))
    })
  }

  return (
    <div className="space-y-6">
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
                    <div className="mt-3 space-y-1.5">
                      {s.licenses.map((l: any) => (
                        <a
                          key={l.key}
                          href={`/keys?q=${encodeURIComponent(l.key)}`}
                          className="flex items-center justify-between gap-3 text-xs rounded-lg px-3 py-2 bg-white/5 border border-white/10 hover:border-purple-500/30"
                        >
                          <span className="font-mono text-gray-300">{l.key}</span>
                          <span className="text-gray-500">
                            {l.macs > 1 ? `Family · ${l.macs} Macs` : 'Pro · 1 Mac'} · bought {formatDateTime(l.created_at)}
                            {l.revoked ? ' · revoked' : ''}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-3 mt-4">
                    <a href={`mailto:${s.email}`} className="text-xs font-medium text-purple-400 hover:text-purple-300">
                      Reply by email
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
