import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { pick } from '@/lib/localized'
import { pageMetadata } from '@/lib/seo'
import { diskAnalyzerCopy } from '@/content/pages/tools/disk-space-analyzer'
import { ToolLanding } from '@/components/site/ToolLanding'

const PATH = '/disk-space-analyzer-mac'
type Params = { locale: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params
  const c = pick(diskAnalyzerCopy, locale)
  return pageMetadata({ locale, pathname: PATH, title: c.metaTitle, description: c.metaDescription, keywords: c.keywords })
}

export default async function DiskSpaceAnalyzerPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params
  setRequestLocale(locale)
  return <ToolLanding locale={locale} path={PATH} copy={pick(diskAnalyzerCopy, locale)} image={{ src: '/real-app-storage.png', width: 1414, height: 840 }} />
}
