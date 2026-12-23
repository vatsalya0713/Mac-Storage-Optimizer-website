'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Copy, Check, Mail, RotateCcw, Ban, Undo2, Laptop, Trash2, Pencil } from 'lucide-react'
import { formatDateTime } from '@/lib/formatDate'
import { MAX_MOVES } from '@/lib/licensePolicy'
import { emailKey, resetActivations, revokeKey } from '../actions'
import { freeDevice, forgetDevice, setMacLimit, updateCustomer, restoreKey } from './actions'

type Props = { license: any; devices: any[]; messages: any[]; history: any[] }

function money(minor?: number | null, currency?: string | null) {
  if (typeof minor !== 'number' || !currency) return null
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(minor / 100)
  } catch {
    return `${(minor / 100).toFixed(2)} ${currency}`
  }
}

function ago(value?: string | null) {
  if (!value) return '—'
  const ms = Date.now() - new Date(value).getTime()
  const days = Math.floor(ms / 86_400_000)
  if (days <= 0) return 'today'
  if (days === 1) return '1 day ago'
  return `${days} days ago`
}

const HISTORY_LABEL: Record<string, string> = {
  'key.generate': 'Key created by admin',
  'key.email': 'License email sent',
  'key.revoke': 'Key revoked',
  'key.restore': 'Key restored',
  'key.reset_devices': 'All Macs freed',
  'key.free_device': 'One Mac freed',
  'key.forget_device': 'Old Mac removed from history',
  'key.set_mac_limit': 'Mac limit changed',
  'key.update_customer': 'Customer details changed',
}

export default function KeyDetailClient({ license: k, devices, messages, history }: Props) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const [editing, setEditing] = useState(false)
  const [email, setEmail] = useState<string>(k.customer_email ?? '')
  const [name, setName] = useState<string>(k.customer_name ?? '')
  const [limit, setLimit] = useState<number>(k.max_activations ?? 1)

  const active = devices.filter((d) => d.is_active)
  const everUsed = new Set(devices.map((d) => d.machine_id)).size
  const seats = k.max_activations ?? 1
  const movesLeft = Math.max(0, seats + MAX_MOVES - everUsed)
  const paid = money(k.amount_minor, k.currency)
  const source = k.payment_provider === 'manual_admin' ? 'Created in admin panel' : k.claim_machine_id ? 'Bought inside the app' : 'Bought on the website'

  const run = (fn: () => Promise<{ ok: boolean; error?: string } | void>, okText: string) =>
    startTransition(async () => {
      try {
        const res = await fn()
        if (res && res.ok === false) setNotice({ ok: false, text: res.error ?? 'Something went wrong.' })
        else {
          setNotice({ ok: true, text: okText })
          router.refresh()
        }
      } catch (e) {
        setNotice({ ok: false, text: (e as Error).message })
      }
    })

  const sendKey = () => {
    const to = window.prompt('Send the license email to:', k.customer_email ?? '')
    if (!to) return
    run(async () => {
      const res = await emailKey(k.id, to)
      return res.ok ? { ok: true } : res
    }, `License email sent to ${to.trim().toLowerCase()}.`)
  }

  const card = 'border border-white/10 rounded-2xl bg-white/5 p-5'
  const btn = 'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/10 text-xs font-medium text-gray-200 hover:border-purple-500/40 disabled:opacity-50'

  return (
    <div className="space-y-6">
      <div className={`${card} flex flex-wrap items-center justify-between gap-4`}>
        <div>
          <div className="flex items-center gap-3">
            <h2 className="font-mono text-xl font-semibold">{k.key}</h2>
            <button
              onClick={() => {
                navigator.clipboard.writeText(k.key)
                setCopied(true)
                setTimeout(() => setCopied(false), 1500)
              }}
              className="text-gray-500 hover:text-white"
              aria-label="Copy key"
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <div className="flex items-center gap-2 mt-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
              {seats > 1 ? `Family · ${seats} Macs` : 'Pro · 1 Mac'}
            </span>
            {k.is_revoked ? (
              <span className="px-2.5 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">Revoked</span>
            ) : (
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Active</span>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {!k.is_revoked && (
            <button onClick={sendKey} disabled={isPending} className={btn}>
              <Mail className="w-3.5 h-3.5" /> Email key
            </button>
          )}
          {active.length > 0 && (
            <button
              onClick={() => confirm('Free every Mac on this key? Pro turns off on them at their next check.') && run(() => resetActivations(k.key), 'All Macs freed. The customer can activate the key again.')}
              disabled={isPending}
              className={btn}
            >
              <RotateCcw className="w-3.5 h-3.5" /> Free all Macs
            </button>
          )}
          {k.is_revoked ? (
            <button onClick={() => run(() => restoreKey(k.id), 'Key restored.')} disabled={isPending} className={btn}>
              <Undo2 className="w-3.5 h-3.5" /> Restore key
            </button>
          ) : (
            <button
              onClick={() => confirm('Revoke this key? Pro turns off on every Mac using it.') && run(() => revokeKey(k.id), 'Key revoked.')}
              disabled={isPending}
              className={`${btn} hover:border-red-500/40 text-red-300`}
            >
              <Ban className="w-3.5 h-3.5" /> Revoke
            </button>
          )}
        </div>
      </div>

      {notice && (
        <div className={`px-4 py-3 rounded-xl text-sm border ${notice.ok ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' : 'bg-red-500/10 border-red-500/20 text-red-300'}`}>
          {notice.text}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <div className={card}>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-300">Customer</h3>
            <button onClick={() => setEditing((v) => !v)} className="text-gray-500 hover:text-white" aria-label="Edit customer">
              <Pencil className="w-3.5 h-3.5" />
            </button>
          </div>
          {editing ? (
            <div className="mt-3 space-y-2">
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm" />
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm" />
              <button
                onClick={() => {
                  run(() => updateCustomer(k.id, email, name), 'Customer details saved.')
                  setEditing(false)
                }}
                disabled={isPending}
                className="px-3 py-1.5 rounded-lg bg-white text-black text-xs font-semibold disabled:opacity-50"
              >
                Save
              </button>
            </div>
          ) : (
            <div className="mt-3 space-y-1 text-sm">
              <p className="text-gray-200 break-all">{k.customer_email || <span className="text-gray-600 italic">No email</span>}</p>
              <p className="text-gray-500">{k.customer_name || 'No name'}</p>
            </div>
          )}
        </div>

        <div className={card}>
          <h3 className="text-sm font-semibold text-gray-300">Purchase</h3>
          <div className="mt-3 space-y-1 text-sm">
            <p className="text-gray-200">{source}</p>
            <p className="text-gray-500">{formatDateTime(k.created_at)}</p>
            {paid && <p className="text-gray-500">Paid {paid}</p>}
            {k.order_id && <p className="text-gray-600 text-xs font-mono break-all">Order {k.order_id}</p>}
          </div>
        </div>

        <div className={card}>
          <h3 className="text-sm font-semibold text-gray-300">Macs</h3>
          <div className="mt-3 space-y-1 text-sm">
            <p className="text-gray-200">
              {active.length} of {seats} in use
            </p>
            <p className="text-gray-500">
              Used on {everUsed} Mac{everUsed === 1 ? '' : 's'} in total · {movesLeft} move{movesLeft === 1 ? '' : 's'} to a new Mac left
            </p>
            <div className="flex items-center gap-2 pt-2">
              <input
                type="number"
                min={1}
                max={50}
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value))}
                className="w-20 bg-black/30 border border-white/10 rounded-lg px-2 py-1.5 text-sm"
                aria-label="Mac limit"
              />
              <button
                onClick={() => run(() => setMacLimit(k.id, limit), `Mac limit set to ${limit}.`)}
                disabled={isPending || limit === seats}
                className="px-3 py-1.5 rounded-lg border border-white/10 text-xs disabled:opacity-40"
              >
                Set Mac limit
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={card}>
        <h3 className="text-sm font-semibold text-gray-300 mb-3">Macs this key was activated on</h3>
        {devices.length === 0 ? (
          <p className="text-sm text-gray-500">Not activated on any Mac yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-500">
                <tr>
                  <th className="py-2 pr-4 font-medium">Mac</th>
                  <th className="py-2 pr-4 font-medium">Status</th>
                  <th className="py-2 pr-4 font-medium">Activated</th>
                  <th className="py-2 pr-4 font-medium">Last seen</th>
                  <th className="py-2 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {devices.map((d) => (
                  <tr key={d.id}>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <Laptop className="w-4 h-4 text-gray-500" />
                        <div>
                          <p className="text-gray-200">{d.machine_name || 'Unnamed Mac'}</p>
                          <p className="text-xs text-gray-600 font-mono">
                            ID {String(d.machine_id).slice(0, 10)}…{d.machine_id === k.claim_machine_id ? ' · bought on this Mac' : ''}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      {d.is_active ? (
                        <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Pro on</span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-xs bg-white/5 text-gray-400 border border-white/10">Freed</span>
                      )}
                    </td>
                    <td className="py-3 pr-4 text-gray-400">{formatDateTime(d.activated_at)}</td>
                    <td className="py-3 pr-4 text-gray-400" title={d.last_validated ? formatDateTime(d.last_validated) : ''}>
                      {ago(d.last_validated)}
                    </td>
                    <td className="py-3 text-right">
                      {d.is_active ? (
                        <button
                          onClick={() => confirm(`Free "${d.machine_name || 'this Mac'}"? Pro turns off on it at its next check.`) && run(() => freeDevice(k.id, d.id), 'Mac freed. The key can be activated on another Mac.')}
                          disabled={isPending}
                          className={btn}
                        >
                          <RotateCcw className="w-3.5 h-3.5" /> Free this Mac
                        </button>
                      ) : (
                        <button
                          onClick={() => confirm(`Remove "${d.machine_name || 'this Mac'}" from the history? This gives the customer one more move to a new Mac.`) && run(() => forgetDevice(k.id, d.id), 'Old Mac removed from the history.')}
                          disabled={isPending}
                          className={btn}
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove from history
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="text-xs text-gray-600 mt-3">
          “Last seen” is the last time the app on that Mac checked its license (it does so every couple of days while in use). A key can move to a new Mac {MAX_MOVES} times on its own; after that the customer gets a message to contact support.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className={card}>
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Support messages</h3>
          {messages.length === 0 ? (
            <p className="text-sm text-gray-500">No messages from this customer or about this key.</p>
          ) : (
            <div className="space-y-2">
              {messages.map((m) => (
                <Link prefetch={false} key={m.id} href={`/support?q=${encodeURIComponent(m.email)}`} className="block rounded-xl px-3 py-2 bg-black/20 border border-white/5 hover:border-purple-500/30">
                  <p className="text-xs text-gray-500">
                    {formatDateTime(m.created_at)} · {m.email} {m.is_read ? '' : '· unread'}
                  </p>
                  <p className="text-sm text-gray-300 line-clamp-2">{m.message}</p>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className={card}>
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Admin history</h3>
          {history.length === 0 ? (
            <p className="text-sm text-gray-500">Nothing changed from the admin panel yet.</p>
          ) : (
            <ul className="space-y-1.5 text-sm">
              {history.map((h) => (
                <li key={h.id} className="flex justify-between gap-3">
                  <span className="text-gray-300">
                    {HISTORY_LABEL[h.action] ?? h.action}
                    {h.details?.to ? ` → ${h.details.to}` : ''}
                    {h.details?.macs ? ` → ${h.details.macs}` : ''}
                  </span>
                  <span className="text-gray-500 text-xs whitespace-nowrap">{formatDateTime(h.created_at)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
