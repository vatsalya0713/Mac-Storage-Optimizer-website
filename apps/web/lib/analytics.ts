// Google Analytics, only with permission. Nothing from Google is requested,
// run or stored until the visitor clicks "Accept" in the cookie notice (now or
// on an earlier visit). Browser-only: call these from effects and handlers.

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-77S20B60EY'
const CONSENT_KEY = 'mdc-analytics-consent'

export type Consent = 'granted' | 'denied'

export function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

export function saveConsent(consent: Consent) {
  try { localStorage.setItem(CONSENT_KEY, consent) } catch {}
  if (consent === 'granted') startAnalytics()
  else removeAnalyticsCookies()
}

/** Loads gtag.js and counts the current page. Does nothing the second time. */
export function startAnalytics() {
  if (window.gtag) return
  window.dataLayer = window.dataLayer || []
  // gtag.js only understands the `arguments` object, not an array.
  window.gtag = function gtag() {
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  // The first page is counted here, with its address fixed now, in case the
  // visitor moves on before gtag.js has loaded. Later pages (link clicks without
  // a full load) are counted by gtag.js itself: "page changes based on browser
  // history events" is on in this property. Sending them here too counts twice.
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false })
  window.gtag('event', 'page_view', {
    page_location: window.location.href,
    page_title: document.title,
    send_to: GA_MEASUREMENT_ID,
  })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.appendChild(script)
}

/** Earlier versions of the site set these before asking. */
export function removeAnalyticsCookies() {
  const names = document.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => n === '_ga' || n.startsWith('_ga_'))
  if (!names.length) return
  const parts = window.location.hostname.split('.')
  const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)]
  for (const name of names) {
    for (const domain of domains) document.cookie = `${name}=; path=/; max-age=0${domain}`
  }
}
