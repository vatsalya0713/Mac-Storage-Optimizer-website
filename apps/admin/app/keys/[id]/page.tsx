import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'
import { getKeyDetail } from './actions'
import KeyDetailClient from './KeyDetailClient'

export const dynamic = 'force-dynamic'

export default async function KeyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const detail = await getKeyDetail(id)
  if (!detail) notFound()

  return (
    <div className="space-y-6">
      <Link prefetch={false} href="/keys" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white">
        <ChevronLeft className="w-4 h-4" /> All license keys
      </Link>
      <KeyDetailClient license={detail.key} devices={detail.devices} messages={detail.messages} history={detail.history} />
    </div>
  )
}
