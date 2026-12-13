import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { pick } from '@/lib/localized'
import { pageMetadata } from '@/lib/seo'
import { macUninstallerCopy } from '@/content/pages/tools/mac-uninstaller'
import { ToolLanding } from '@/components/site/ToolLanding'

const PATH = '/mac-uninstaller'
type Params = { locale: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params
  const c = pick(macUninstallerCopy, locale)
  return pageMetadata({ locale, pathname: PATH, title: c.metaTitle, description: c.metaDescription, keywords: c.keywords })
}

export default async function MacUninstallerPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params
  setRequestLocale(locale)
  return <ToolLanding locale={locale} path={PATH} copy={pick(macUninstallerCopy, locale)} image={{ src: '/real-app-uninstaller-new.png', width: 1920, height: 1198 }} />
}
