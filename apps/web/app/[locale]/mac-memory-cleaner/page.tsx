import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { pick } from '@/lib/localized'
import { pageMetadata } from '@/lib/seo'
import { macMemoryCleanerCopy } from '@/content/pages/tools/mac-memory-cleaner'
import { ToolLanding } from '@/components/site/ToolLanding'

const PATH = '/mac-memory-cleaner'
type Params = { locale: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params
  const c = pick(macMemoryCleanerCopy, locale)
  return pageMetadata({ locale, pathname: PATH, title: c.metaTitle, description: c.metaDescription, keywords: c.keywords })
}

export default async function MacMemoryCleanerPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params
  setRequestLocale(locale)
  return <ToolLanding locale={locale} path={PATH} copy={pick(macMemoryCleanerCopy, locale)} image={{ src: '/real-app-monitor.png', width: 1414, height: 840 }} />
}
