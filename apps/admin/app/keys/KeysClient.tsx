'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { revokeKey, generateKey, resetActivations, emailKey, sendTestEmail } from './actions'
import { Plus, Ban, Loader2, Copy, Check, RotateCcw, Download, Mail, Send } from 'lucide-react'
import { PaginatedSearch } from '@/components/PaginatedSearch'
import { FilterBar } from '@/components/FilterBar'
import { KEY_FILTER_DEFS, KEY_SORT_DEF } from '@/lib/filters'

export default function KeysClient({
  keys: initialKeys,
  page,
  pageSize,
  total,
}: {
  keys: any[]
  page: number
  pageSize: number
  total: number
}) {
  const [keys, setKeys] = useState(initialKeys)
  // New data from the server (search, filter, page change, refresh) replaces the local copy.
  const [lastServerData, setLastServerData] = useState(initialKeys)
  if (initialKeys !== lastServerData) {
    setLastServerData(initialKeys)
    setKeys(initialKeys)
  }
  const [isPending, startTransition] = useTransition()
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const [showModal, setShowModal] = useState(false)
  const [maxActivations, setMaxActivations] = useState(1)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null)

  const handleEmail = (id: string, saved?: string | null) => {
    const to = window.prompt('Send this license key to which email?', saved ?? '')
    if (!to) return
    startTransition(async () => {
      const res = await emailKey(id, to)
      setNotice(res.ok ? { ok: true, text: `License email sent to ${res.to}. Check the inbox (and spam) to confirm delivery.` } : { ok: false, text: `Email not sent: ${res.error}` })
    })
  }

  const handleTestEmail = () => {
    const to = window.prompt('Send a test license email (sample key, activates nothing) to:')
    if (!to) return
    startTransition(async () => {
      const res = await sendTestEmail(to)
      setNotice(res.ok ? { ok: true, text: `Test email sent to ${to}. If it arrives, Resend is working.` } : { ok: false, text: `Resend failed: ${res.error}` })
    })
  }

  const handleRevoke = async (id: string) => {
    if (confirm('Are you sure you want to revoke this key? This cannot be undone.')) {
      startTransition(async () => {
        await revokeKey(id)
        setKeys((prev) => prev.map((k) => (k.id === id ? { ...k, is_revoked: true } : k)))
      })
    }
  }

  const handleReset = async (licenseKey: string) => {
    if (confirm('Free every device seat on this key? The customer can then activate it on a new Mac.')) {
      startTransition(async () => {
        await resetActivations(licenseKey)
      })
    }
  }

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    startTransition(async () => {
      try {
        const { key: newKey, emailError } = await generateKey(maxActivations, email, name)
        setShowModal(false)
        setKeys((prev) => [newKey, ...prev])
        setEmail('')
        setName('')
        if (email) {
          setNotice(emailError ? { ok: false, text: `Key created, but the email failed: ${emailError}` } : { ok: true, text: `Key created and emailed to ${email}.` })
        }
      } catch (err) {
        setNotice({ ok: false, text: (err as Error).message })
      }
      return
    })
  }

  const copyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="space-y-6">
      <FilterBar filters={KEY_FILTER_DEFS} sort={KEY_SORT_DEF} />
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
        <PaginatedSearch placeholder="Search keys..." total={total} page={page} pageSize={pageSize} />

        <div className="flex gap-2">
          <a
            href="/api/export/license-keys"
            className="flex items-center justify-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-gray-200 font-medium rounded-xl hover:bg-white/10 transition-colors text-sm whitespace-nowrap"
          >
            <Download className="w-4 h-4" /> Export CSV
          </a>
          <button
            onClick={handleTestEmail}
            disabled={isPending}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-gray-200 font-medium rounded-xl hover:bg-white/10 transition-colors text-sm whitespace-nowrap"
          >
            <Send className="w-4 h-4" /> Test email
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-white text-black font-medium rounded-xl hover:bg-gray-100 transition-colors text-sm whitespace-nowrap"
          >
            <Plus className="w-4 h-4" /> Generate Key
          </button>
        </div>
      </div>

      {notice && (
        <div className={`rounded-xl border px-4 py-3 text-sm flex justify-between gap-4 ${notice.ok ? 'bg-green-500/10 border-green-500/20 text-green-300' : 'bg-red-500/10 border-red-500/20 text-red-300'}`}>
          <span>{notice.text}</span>
          <button onClick={() => setNotice(null)} className="text-gray-400 hover:text-white">Dismiss</button>
        </div>
      )}

      <div className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden backdrop-blur-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-black/40 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 font-medium text-gray-400">License Key</th>
                <th className="px-6 py-4 font-medium text-gray-400">Customer</th>
                <th className="px-6 py-4 font-medium text-gray-400">Tier</th>
                <th className="px-6 py-4 font-medium text-gray-400">Macs in use</th>
                <th className="px-6 py-4 font-medium text-gray-400">Status</th>
                <th className="px-6 py-4 font-medium text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {keys.map((key) => (
                <tr key={key.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-mono flex items-center gap-2">
                    <Link prefetch={false} href={`/keys/${key.id}`} className="hover:text-purple-300 underline-offset-4 hover:underline" title="Open key details">
                      {key.key}
                    </Link>
                    <button
                      onClick={() => copyToClipboard(key.id, key.key)}
                      className="text-gray-500 hover:text-white transition-colors"
                    >
                      {copiedId === key.id ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-gray-300">
                    {key.customer_email ? (
                      <div className="flex flex-col">
                        <span>{key.customer_email}</span>
                        {key.customer_name && <span className="text-xs text-gray-500">{key.customer_name}</span>}
                      </div>
                    ) : (
                      <span className="text-gray-600 italic">None</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="capitalize px-2.5 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">
                      {key.tier}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-300">
                    <Link prefetch={false} href={`/keys/${key.id}`} className="hover:text-purple-300">
                      {key.active_macs ?? 0} of {key.max_activations} Mac{key.max_activations === 1 ? '' : 's'}
                    </Link>
                    {key.last_seen && <p className="text-xs text-gray-500">seen {new Date(key.last_seen).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</p>}
                  </td>
                  <td className="px-6 py-4">
                    <div className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${
                      key.is_revoked
                        ? 'bg-red-500/10 text-red-400 border-red-500/20'
                        : 'bg-green-500/10 text-green-400 border-green-500/20'
                    }`}>
                      {key.is_revoked ? 'Revoked' : 'Active'}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {!key.is_revoked && (
                      <button
                        onClick={() => handleEmail(key.id, key.customer_email)}
                        disabled={isPending}
                        className="text-gray-500 hover:text-green-400 transition-colors p-2 rounded-lg hover:bg-green-500/10"
                        title="Email this key to the customer"
                      >
                        <Mail className="w-4 h-4" />
                      </button>
                    )}
                    {!key.is_revoked && (
                      <button
                        onClick={() => handleReset(key.key)}
                        disabled={isPending}
                        className="text-gray-500 hover:text-blue-400 transition-colors p-2 rounded-lg hover:bg-blue-500/10"
                        title="Reset devices (free all seats)"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    )}
                    {!key.is_revoked && (
                      <button
                        onClick={() => handleRevoke(key.id)}
                        disabled={isPending}
                        className="text-gray-500 hover:text-red-400 transition-colors p-2 rounded-lg hover:bg-red-500/10"
                        title="Revoke Key"
                      >
                        <Ban className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}

              {keys.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    No keys found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#111] border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-4">Generate License Key</h3>
              <form onSubmit={handleGenerate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Plan</label>
                  <select
                    value={maxActivations === 1 ? '1' : maxActivations === 5 ? '5' : 'custom'}
                    onChange={(e) => e.target.value !== 'custom' && setMaxActivations(Number(e.target.value))}
                    className="w-full px-4 py-2 bg-black border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  >
                    <option value="1">Pro — 1 Mac</option>
                    <option value="5">Family — 5 Macs</option>
                    <option value="custom">Custom number of Macs</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Customer email (optional — the key is emailed)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="customer@example.com"
                    className="w-full px-4 py-2 bg-black border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Customer name (optional)</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2 bg-black border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Macs this key works on</label>
                  <input
                    type="number"
                    min="1"
                    value={maxActivations}
                    max="50"
                    onChange={(e) => setMaxActivations(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full px-4 py-2 bg-black border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 mt-6 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isPending}
                    className="px-4 py-2 text-sm font-medium bg-white text-black rounded-xl hover:bg-gray-100 transition-colors flex items-center gap-2"
                  >
                    {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                    Generate
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
