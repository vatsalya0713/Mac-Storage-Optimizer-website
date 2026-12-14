// Client-side guess at the visitor's Mac, used to suggest the right
// download. Only Chromium browsers (Chrome, Edge, Brave, Arc, Opera) report
// the real macOS version, via User-Agent Client Hints; Safari and Firefox
// freeze it at 10.15.7, so for them the version stays unknown and the page
// just states the requirement. Nothing here is sent anywhere.

export const MIN_MACOS_MAJOR = 12

export type MacCheck =
  | { kind: 'mac'; major: number; version: string; supported: boolean }
  | { kind: 'mac-unknown' }
  | { kind: 'other' }

const NAMES: Record<number, string> = {
  10: 'macOS', 11: 'Big Sur', 12: 'Monterey', 13: 'Ventura', 14: 'Sonoma', 15: 'Sequoia', 26: 'Tahoe',
}

/** "macOS 15 Sequoia", "macOS 10.14 Mojave"-style label for a version string. */
export function macLabel(version: string): string {
  const [maj, min] = version.split('.').map((n) => parseInt(n, 10))
  if (maj === 10) {
    const old: Record<number, string> = { 13: 'High Sierra', 14: 'Mojave', 15: 'Catalina' }
    return `macOS 10.${min}${old[min] ? ` ${old[min]}` : ''}`
  }
  return `macOS ${maj}${NAMES[maj] ? ` ${NAMES[maj]}` : ''}`
}

type UAData = { platform?: string; getHighEntropyValues?: (hints: string[]) => Promise<{ platformVersion?: string }> }

export async function detectMac(): Promise<MacCheck> {
  if (typeof navigator === 'undefined') return { kind: 'mac-unknown' }
  // Local testing only: /downloads?mdcMac=11.7 (or =other) pretends to be that Mac.
  if (process.env.NODE_ENV === 'development') {
    const sim = new URLSearchParams(window.location.search).get('mdcMac')
    if (sim === 'other') return { kind: 'other' }
    if (sim && /^\d+(\.\d+)*$/.test(sim)) {
      const major = parseInt(sim, 10)
      return { kind: 'mac', major, version: sim, supported: major >= MIN_MACOS_MAJOR }
    }
  }
  const ua = navigator.userAgent
  // iPadOS Safari asks for the desktop site and claims to be a Mac.
  const isIPad = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1
  if (!/Macintosh|Mac OS X/.test(ua) || isIPad || /iPhone|iPad|Android/.test(ua)) return { kind: 'other' }

  const data = (navigator as Navigator & { userAgentData?: UAData }).userAgentData
  if (data?.getHighEntropyValues && data.platform === 'macOS') {
    try {
      const { platformVersion } = await Promise.race([
        data.getHighEntropyValues(['platformVersion']),
        new Promise<{ platformVersion?: string }>((resolve) => setTimeout(() => resolve({}), 800)),
      ])
      const major = parseInt(platformVersion ?? '', 10)
      if (platformVersion && major >= 10) {
        return { kind: 'mac', major, version: platformVersion, supported: major >= MIN_MACOS_MAJOR }
      }
    } catch {
      /* fall through */
    }
  }
  return { kind: 'mac-unknown' }
}
