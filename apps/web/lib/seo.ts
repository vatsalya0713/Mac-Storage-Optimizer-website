import type { Metadata } from 'next'
import { routing } from '@/i18n/routing'
import { isLocale, languageTag, ogLocale } from '@/i18n/locales'

export const SITE_URL = 'https://www.macdiskcleaner.com'

/** '/pricing' → '/pricing' (en), '/es/pricing' (es). '/' → '/' or '/es'. */
export function localizedPath(locale: string, pathname: string) {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`
  if (pathname === '/') return prefix || '/'
  return `${prefix}${pathname}`
}

export function absoluteUrl(locale: string, pathname: string) {
  const path = localizedPath(locale, pathname)
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}

/**
 * canonical + hreflang for a page that exists in `available` locales.
 * Every translated URL points at itself as canonical and lists all siblings
 * (plus x-default → English), which is what Google expects for hreflang.
 */
export function localeAlternates(
  locale: string,
  pathname: string,
  available: readonly string[] = routing.locales,
): NonNullable<Metadata['alternates']> {
  const languages: Record<string, string> = {}
  for (const l of available) languages[languageTag(l)] = localizedPath(l, pathname)
  if (available.includes(routing.defaultLocale)) languages['x-default'] = localizedPath(routing.defaultLocale, pathname)
  return { canonical: localizedPath(locale, pathname), languages }
}

const BRAND_SUFFIX = ' | MacDiskCleaner'

// Search results cut titles by width, and a Chinese, Japanese or Korean
// character is about as wide as two Latin letters.
function displayWidth(text: string) {
  return [...text].reduce((w, c) => w + (/[\u1100-\u11ff\u2e80-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uff60]/.test(c) ? 2 : 1), 0)
}

/** Full metadata for a translated page: title, description, hreflang, OG and Twitter. */

export function pageMetadata({
  locale,
  pathname,
  title,
  description,
  available = routing.locales,
  type = 'website',
  publishedTime,
  modifiedTime,
  keywords,
}: {
  locale: string
  pathname: string
  title: string
  description: string
  available?: readonly string[]
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  keywords?: string[]
}): Metadata {
  return {
    // Titles that already name the brand skip the "| MacDiskCleaner" suffix
    // from the layout template, so they don't repeat it. So do titles the
    // suffix would push past ~70 characters, where search results cut them.
    title: title.includes('MacDiskCleaner') || displayWidth(title) + BRAND_SUFFIX.length > 70 ? { absolute: title } : title,
    description,
    keywords,
    alternates: localeAlternates(locale, pathname, available),
    openGraph: {
      title,
      description,
      url: localizedPath(locale, pathname),
      siteName: 'MacDiskCleaner',
      locale: ogLocale(locale),
      alternateLocale: available.filter((l) => l !== locale && isLocale(l)).map(ogLocale),
      type,
      images: ['/hero-macbook.jpg'],
      ...(type === 'article' ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/hero-macbook.jpg'] },
  }
}

/** Formats an ISO date (YYYY-MM-DD) for display in the page's language. */
export function formatDate(iso: string, locale: string) {
  const tag = locale === 'en' ? 'en-US' : languageTag(locale)
  return new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString(tag, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
