import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { pick } from '@/lib/localized'
import { pageMetadata } from '@/lib/seo'
import { macStorageCleanerCopy } from '@/content/pages/tools/mac-storage-cleaner'
import { ToolLanding } from '@/components/site/ToolLanding'

const PATH = '/mac-storage-cleaner'
type Params = { locale: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params
  const c = pick(macStorageCleanerCopy, locale)
  return pageMetadata({ locale, pathname: PATH, title: c.metaTitle, description: c.metaDescription, keywords: c.keywords })
}

export default async function MacStorageCleanerPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params
  setRequestLocale(locale)
  return <ToolLanding locale={locale} path={PATH} copy={pick(macStorageCleanerCopy, locale)} image={{ src: '/real-app-cleanup-new.png', width: 1531, height: 1027 }} />
}
