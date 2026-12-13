import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { pick } from '@/lib/localized'
import { pageMetadata } from '@/lib/seo'
import { duplicateFinderCopy } from '@/content/pages/tools/duplicate-finder'
import { ToolLanding } from '@/components/site/ToolLanding'

const PATH = '/duplicate-file-finder-mac'
type Params = { locale: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params
  const c = pick(duplicateFinderCopy, locale)
  return pageMetadata({ locale, pathname: PATH, title: c.metaTitle, description: c.metaDescription, keywords: c.keywords })
}

export default async function DuplicateFinderPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params
  setRequestLocale(locale)
  return <ToolLanding locale={locale} path={PATH} copy={pick(duplicateFinderCopy, locale)} image={{ src: '/real-app-duplicates-new.png', width: 1498, height: 1050 }} />
}
