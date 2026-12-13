import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { pick } from '@/lib/localized'
import { pageMetadata } from '@/lib/seo'
import { noSubscriptionCopy } from '@/content/pages/tools/no-subscription'
import { ToolLanding } from '@/components/site/ToolLanding'

const PATH = '/mac-cleaner-no-subscription'
type Params = { locale: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params
  const c = pick(noSubscriptionCopy, locale)
  return pageMetadata({ locale, pathname: PATH, title: c.metaTitle, description: c.metaDescription, keywords: c.keywords })
}

export default async function NoSubscriptionPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params
  setRequestLocale(locale)
  return <ToolLanding locale={locale} path={PATH} copy={pick(noSubscriptionCopy, locale)} image={{ src: '/real-app-dashboard-v2.png', width: 1360, height: 800 }} />
}
