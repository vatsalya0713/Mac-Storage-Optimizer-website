import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { pick } from '@/lib/localized'
import { pageMetadata } from '@/lib/seo'
import { largeFileFinderCopy } from '@/content/pages/tools/large-file-finder'
import { ToolLanding } from '@/components/site/ToolLanding'

const PATH = '/large-file-finder-mac'
type Params = { locale: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params
  const c = pick(largeFileFinderCopy, locale)
  return pageMetadata({ locale, pathname: PATH, title: c.metaTitle, description: c.metaDescription, keywords: c.keywords })
}

export default async function LargeFileFinderPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params
  setRequestLocale(locale)
  return <ToolLanding locale={locale} path={PATH} copy={pick(largeFileFinderCopy, locale)} image={{ src: '/real-app-largefiles-new.png', width: 1514, height: 1039 }} />
}
