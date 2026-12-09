// Tells Bing (and the other IndexNow engines: Yandex, Seznam, Naver…) which
// pages exist or changed, so new guides are crawled in hours, not weeks.
// Bing's index also feeds ChatGPT search and Copilot.
//
// Run AFTER a deploy is live:
//   npm run indexnow --workspace=web                 # every URL in the live sitemap
//   npm run indexnow --workspace=web -- /blog/foo /de/blog/foo   # only these paths
//
// The key file is served from public/<key>.txt; the key must match
// lib/indexNow.ts. Google does not use IndexNow: use Search Console there.

const KEY = '527ed575dde1478696d0b322fb9aa18e'
const HOST = 'www.macdiskcleaner.com'
const SITE = `https://${HOST}`

async function sitemapUrls() {
  const res = await fetch(`${SITE}/sitemap.xml`)
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`)
  const xml = await res.text()
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
}

const args = process.argv.slice(2)
const urls = args.length
  ? args.map((p) => (p.startsWith('http') ? p : `${SITE}${p.startsWith('/') ? '' : '/'}${p}`))
  : await sitemapUrls()

const foreign = urls.filter((u) => new URL(u).host !== HOST)
if (foreign.length) throw new Error(`Refusing to submit URLs outside ${HOST}: ${foreign.join(', ')}`)
if (!urls.length) throw new Error('No URLs to submit')

// The key file must be reachable, or every engine rejects the submission.
const keyRes = await fetch(`${SITE}/${KEY}.txt`)
if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  throw new Error(`Key file ${SITE}/${KEY}.txt is missing or wrong; deploy first`)
}

// IndexNow accepts up to 10,000 URLs per request.
for (let i = 0; i < urls.length; i += 10000) {
  const batch = urls.slice(i, i + 10000)
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: batch }),
  })
  // 200 = accepted, 202 = accepted, key validation pending.
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow returned ${res.status}: ${await res.text()}`)
  }
  console.log(`Submitted ${batch.length} URLs (HTTP ${res.status})`)
}
