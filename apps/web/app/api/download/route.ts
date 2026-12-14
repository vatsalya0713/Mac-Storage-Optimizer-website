import { NextRequest, NextResponse } from 'next/server'
import { createHash } from 'node:crypto'
import { getLatestRelease } from '@/lib/latestRelease'
import { supabaseAdmin } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

// Canonical "always the current version" download link, used by every
// download button/CTA on the site and by install.sh. Also the single place
// a download is counted for the admin panel's Downloads page — logs a row
// (best-effort, never blocks the redirect) with coarse geo from Vercel's
// edge headers and a one-way IP hash (never the raw IP) for rough
// distinct-visitor counting.
// Crawlers, link-preview fetchers and security scanners follow download
// links too (e.g. a link pasted in chat or email is fetched by the
// provider's scanner). They get the file but aren't counted as downloads.
const CRAWLER = /bot\b|bot\/|crawl|spider|slurp|preview|scanner|monitor|checker|validator|headless|lighthouse|facebookexternalhit|embedly|whatsapp|telegram|discord|slack|skype|outlook|safelinks|proofpoint|mimecast|barracuda|virustotal|urlscan/i
// Command-line clients (an AI agent or script downloading for its user).
const CLI = /^(curl|wget|python|go-http|node|axios|undici|okhttp|java|libwww|httpie|aiohttp|powershell)/i
// Repeat hits from the same visitor within this window count once
// (e.g. the downloads page button plus the automatic start).
const DEDUPE_MS = 10 * 60 * 1000

function requestedSource(request: NextRequest): string {
  const src = request.nextUrl.searchParams.get('src') ?? ''
  return /^[a-z0-9-]{1,32}$/.test(src) ? src : 'dmg'
}

// Link checkers often send HEAD first: answer it without counting.
export async function HEAD() {
  const release = await getLatestRelease()
  return NextResponse.redirect(release.url, { status: 302, headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' } })
}

export async function GET(request: NextRequest) {
  const release = await getLatestRelease()
  const ua = request.headers.get('user-agent')?.trim() ?? ''
  const isCrawler = !ua || CRAWLER.test(ua)
  let source = requestedSource(request)
  // A script or agent fetching the plain link is labelled as such, so the
  // admin panel can tell it apart from people clicking in a browser.
  if (!isCrawler && CLI.test(ua) && source === 'dmg') source = 'cli'

  const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || ''
  const salt = process.env.LICENSE_SIGNING_KEY || 'mdc-download-log'
  const ipHash = ip ? createHash('sha256').update(`${salt}|${ip}`).digest('hex').slice(0, 24) : null

  // Awaited (with a timeout) rather than fire-and-forget: a serverless
  // function can be frozen the instant it returns a response, so a
  // background write started after the redirect isn't guaranteed to finish.
  // The insert itself is a few ms; the timeout just stops a slow/unreachable
  // database from ever delaying the actual download.
  const logInsert = (async () => {
    if (isCrawler) return
    if (ipHash) {
      const since = new Date(Date.now() - DEDUPE_MS).toISOString()
      const { data: recent } = await supabaseAdmin
        .from('download_logs')
        .select('id')
        .eq('ip_hash', ipHash)
        .gte('created_at', since)
        .limit(1)
      if (recent && recent.length > 0) return
    }
    const { error } = await supabaseAdmin.from('download_logs').insert([
      {
        // Short slug only (e.g. dmg, installer, downloads-page, cli) — never arbitrary text.
        source,
        version: release.version,
        country: request.headers.get('x-vercel-ip-country'),
        region: request.headers.get('x-vercel-ip-country-region'),
        city: request.headers.get('x-vercel-ip-city') ? decodeURIComponent(request.headers.get('x-vercel-ip-city')!) : null,
        ip_hash: ipHash,
        referrer: request.headers.get('referer')?.slice(0, 300) || null,
      },
    ])
    // Table not created yet, or any other hiccup: never let logging break downloads.
    if (error) console.error('download_logs insert failed:', error.message)
  })().catch((e) => console.error('download_logs failed:', e))
  await Promise.race([logInsert, new Promise((resolve) => setTimeout(resolve, 1500))])

  return NextResponse.redirect(release.url, { status: 302, headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' } })
}
