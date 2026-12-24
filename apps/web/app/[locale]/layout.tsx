import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { routing } from '@/i18n/routing'
import { languageTag, ogLocale, textDirection } from '@/i18n/locales'
import { localeAlternates } from '@/lib/seo'
import { StructuredData } from '@/components/StructuredData'
import { CookieNotice } from '@/components/CookieNotice'
import { LanguageSuggestion } from '@/components/LanguageSuggestion'
import { AnalyticsTracker } from '@/components/AnalyticsTracker'
import '../globals.css'

// Pages are prerendered, but they show the current release (version, size,
// checksum). Re-render at most every 10 minutes so a release published from
// the admin panel appears without a redeploy. Downloads themselves always go
// through /api/download, which is resolved live.
export const revalidate = 600

// Only the Latin file is preloaded. The browser fetches the small Latin
// Extended or Cyrillic file only on pages that use it. Scripts Inter does not
// have (Japanese, Korean, Chinese, Arabic, Hebrew, Thai, Georgian) use the
// visitor's own system fonts (globals.css).
const inter = Inter({ subsets: ['latin'] })

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })
  const siteUrl = 'https://www.macdiskcleaner.com'
  const path = locale === routing.defaultLocale ? '/' : `/${locale}`

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t('homeTitle'),
      template: `%s | ${t('siteName')}`,
    },
    description: t('homeDescription'),
    alternates: localeAlternates(locale, '/'),
    icons: {
      icon: '/favicon.png',
      apple: '/apple-touch-icon.png',
    },
    verification: {
      google: 'K-3hGrI5bp9mqpqdkG1kn986ZE7B_rFpdolftpeZJo8',
      yandex: 'dc0c73b2ca5a65b7',
    },
    openGraph: {
      title: t('homeTitle'),
      description: t('homeDescription'),
      url: path,
      siteName: t('siteName'),
      images: ['/hero-macbook.jpg'],
      locale: ogLocale(locale),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('homeTitle'),
      description: t('homeDescription'),
      images: ['/hero-macbook.jpg'],
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <html lang={languageTag(locale)} dir={textDirection(locale)} className="scroll-smooth">
      <body className={`${inter.className} bg-white text-[#1D1D1F] antialiased`} suppressHydrationWarning>
        <StructuredData locale={locale} />
        <AnalyticsTracker />
        <NextIntlClientProvider messages={messages}>
          {children}
          <CookieNotice />
          <LanguageSuggestion />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
