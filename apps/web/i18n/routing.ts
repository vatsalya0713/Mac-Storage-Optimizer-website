import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  // Lower case, because these are also the URL prefixes. Names, language tags
  // and Open Graph codes live in i18n/locales.ts.
  locales: ['en', 'es', 'de', 'fr', 'it', 'pt-br', 'nl', 'tr', 'ja', 'ko', 'zh-hant', 'zh-hans', 'ar', 'pl', 'sv', 'id', 'th', 'he', 'ro', 'ru', 'hr', 'sr', 'ms', 'ca', 'ka'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  // No automatic redirects based on Accept-Language or a remembered cookie:
  // every URL always serves the language it names. Search engines (and
  // visitors following a shared link) must be able to reach each version;
  // hreflang tells Google which one to show, and the language switcher lets
  // people change it themselves.
  localeDetection: false,
  // hreflang is emitted per page in the HTML (lib/seo.ts), which knows which
  // pages are really translated. The middleware's automatic Link header would
  // advertise translated versions of English-only pages too, contradicting
  // their canonicals.
  alternateLinks: false,
})

export type Locale = (typeof routing.locales)[number]
