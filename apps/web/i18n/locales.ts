import { routing, type Locale } from './routing'

/**
 * Everything that differs per language besides the text itself.
 * `code` is the URL prefix (always lower case); `tag` is the BCP 47 language
 * tag used in <html lang>, hreflang, structured data and date formatting.
 * `core` languages have every guide; the others have the main guides only.
 * This list order is also the order of the language menu.
 */
export const LOCALES: { code: Locale; tag: string; og: string; label: string; english: string; core: boolean }[] = [
  { code: 'en', tag: 'en', og: 'en_US', label: 'English', english: 'English', core: true },
  { code: 'es', tag: 'es', og: 'es_ES', label: 'Español', english: 'Spanish', core: true },
  { code: 'de', tag: 'de', og: 'de_DE', label: 'Deutsch', english: 'German', core: true },
  { code: 'fr', tag: 'fr', og: 'fr_FR', label: 'Français', english: 'French', core: true },
  { code: 'it', tag: 'it', og: 'it_IT', label: 'Italiano', english: 'Italian', core: false },
  { code: 'pt-br', tag: 'pt-BR', og: 'pt_BR', label: 'Português (Brasil)', english: 'Brazilian Portuguese', core: false },
  { code: 'nl', tag: 'nl', og: 'nl_NL', label: 'Nederlands', english: 'Dutch', core: false },
  { code: 'tr', tag: 'tr', og: 'tr_TR', label: 'Türkçe', english: 'Turkish', core: false },
  { code: 'ja', tag: 'ja', og: 'ja_JP', label: '日本語', english: 'Japanese', core: false },
  { code: 'ko', tag: 'ko', og: 'ko_KR', label: '한국어', english: 'Korean', core: false },
  { code: 'zh-hant', tag: 'zh-Hant', og: 'zh_TW', label: '繁體中文', english: 'Traditional Chinese', core: false },
  { code: 'zh-hans', tag: 'zh-Hans', og: 'zh_CN', label: '简体中文', english: 'Simplified Chinese', core: false },
  { code: 'ar', tag: 'ar', og: 'ar_AR', label: 'العربية', english: 'Arabic', core: false },
  { code: 'pl', tag: 'pl', og: 'pl_PL', label: 'Polski', english: 'Polish', core: false },
  { code: 'sv', tag: 'sv', og: 'sv_SE', label: 'Svenska', english: 'Swedish', core: false },
  { code: 'id', tag: 'id', og: 'id_ID', label: 'Bahasa Indonesia', english: 'Indonesian', core: false },
  { code: 'th', tag: 'th', og: 'th_TH', label: 'ไทย', english: 'Thai', core: false },
  { code: 'he', tag: 'he', og: 'he_IL', label: 'עברית', english: 'Hebrew', core: false },
  { code: 'ro', tag: 'ro', og: 'ro_RO', label: 'Română', english: 'Romanian', core: false },
  { code: 'ru', tag: 'ru', og: 'ru_RU', label: 'Русский', english: 'Russian', core: false },
  { code: 'hr', tag: 'hr', og: 'hr_HR', label: 'Hrvatski', english: 'Croatian', core: false },
  { code: 'sr', tag: 'sr-Latn', og: 'sr_RS', label: 'Srpski', english: 'Serbian', core: false },
  { code: 'ms', tag: 'ms', og: 'ms_MY', label: 'Bahasa Melayu', english: 'Malay', core: false },
  { code: 'ca', tag: 'ca', og: 'ca_ES', label: 'Català', english: 'Catalan', core: false },
  { code: 'ka', tag: 'ka', og: 'ka_GE', label: 'ქართული', english: 'Georgian', core: false },
]

const byCode = new Map<string, (typeof LOCALES)[number]>(LOCALES.map((l) => [l.code, l]))

export function isLocale(value: string): value is Locale {
  return (routing.locales as readonly string[]).includes(value)
}

/** 'pt-br' → 'pt-BR'. Unknown values are returned unchanged. */
export function languageTag(locale: string) {
  return byCode.get(locale)?.tag ?? locale
}

/** Arabic and Hebrew are written right to left. */
export function textDirection(locale: string): 'rtl' | 'ltr' {
  return locale === 'ar' || locale === 'he' ? 'rtl' : 'ltr'
}

function list(names: string[]) {
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
}

/** For the English text files read by AI assistants: 'Spanish (/es), German (/de) and French (/fr)'. */
export function otherLanguages(locales: readonly string[]) {
  return list(LOCALES.filter((l) => l.code !== 'en' && locales.includes(l.code)).map((l) => `${l.english} (/${l.code})`))
}

export function ogLocale(locale: string) {
  return byCode.get(locale)?.og ?? 'en_US'
}
