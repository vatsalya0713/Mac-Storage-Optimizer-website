// Fails when a translation is incomplete or breaks a rule for the site text.
//   node scripts/check-translations.mjs [locale…]
//
// Checks: no missing messages, placeholders kept, no blog front matter or link
// lost, and no text that names a payment method or a local currency.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const at = (...p) => path.join(ROOT, ...p)
const only = process.argv.slice(2)
const all = fs.readdirSync(at('messages')).map((f) => path.basename(f, '.json'))
const locales = only.length ? only : all
const problems = []

const files = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(dir, e.name)) : [path.join(dir, e.name)]))
    : []
const flat = (o, p = '') =>
  typeof o === 'object' && o ? Object.entries(o).flatMap(([k, v]) => flat(v, `${p}.${k}`)) : [[p, String(o)]]
const tokens = (s) => (s.match(/\{\w+|<\/?\w+>/g) ?? []).sort().join(' ')

// --- Messages -------------------------------------------------------------
const en = flat(JSON.parse(fs.readFileSync(at('messages', 'en.json'), 'utf8')))
for (const locale of locales) {
  const own = new Map(flat(JSON.parse(fs.readFileSync(at('messages', `${locale}.json`), 'utf8'))))
  for (const [key, text] of en) {
    if (!own.get(key)) problems.push(`${locale}: message missing ${key}`)
    else if (tokens(text) !== tokens(own.get(key))) problems.push(`${locale}: placeholders differ in ${key}`)
  }
  if (own.size !== en.length) problems.push(`${locale}: ${own.size} messages, English has ${en.length}`)
}

// --- Payment methods and local currencies ----------------------------------
// The checkout shows what is available; the site never lists it. One guide
// mentions Apple Pay for another reason (cards are removed when a Mac is erased).
const PAYMENT = /Apple\s?Pay|Google\s?Pay|PayPal|Alipay|WeChat Pay|支付宝|微信支付|アップルペイ|애플페이|iDEAL\b|Bancontact|Klarna|\bBLIK\b|Swish\b|GoPay|\bOVO\b|QRIS|PromptPay|\bFPX\b|\bUPI\b|\bPix\b/u
const CURRENCY = /[€£¥₹₩₺₪₽₾฿₫]\s?\d|\d\s?[€£¥₹₩₺₪₽₾฿₫]|\bR\$\s?\d|\bNT\$|\bRp\s?\d|\bRM\s?\d|\b(?:EUR|GBP|JPY|INR|BRL|KRW|TRY|PLN|SEK|IDR|THB|ILS|RON|RUB|RSD|MYR|GEL|CNY|SAR|AED|EGP)\b|\d\s?(?:zł|złotych|kr|lei|kuna|dinara)(?!\p{L})|\d\s?(?:рубл|лари|ლარი|บาท|שקל|ريال|درهم|جنيه|人民币|円|元|원)/u
const ALLOWED = /clean-mac-before-selling\.mdx$/
const sources = [
  ...locales.map((l) => at('messages', `${l}.json`)),
  ...files(at('content', 'pages')).filter((f) => !only.length || only.some((l) => f.includes(`/i18n/${l}/`))),
  ...locales.flatMap((l) => files(at('content', 'blog', l))),
  ...(only.length ? [] : files(at('app')).filter((f) => /llms/.test(f))),
]
for (const file of sources) {
  if (ALLOWED.test(file)) continue
  fs.readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      const hit = line.match(PAYMENT) ?? line.match(CURRENCY)
      if (hit) problems.push(`${path.relative(ROOT, file)}:${i + 1}: names a payment method or currency (${hit[0]})`)
    })
}

// --- Posts: same links, headings, code and front matter as English ---------
const shape = (s) => ({
  links: (s.match(/\]\([^)]+\)/g) ?? []).sort().join(' '),
  headings: (s.match(/^#+ /gm) ?? []).join(''),
  code: (s.match(/^```[\s\S]*?^```/gm) ?? []).join('\n'),
  rows: (s.match(/^\|/gm) ?? []).length,
  questions: (s.match(/^\s+- q:/gm) ?? []).length,
})
const FULL = new Set(['en', 'es', 'de', 'fr'])
for (const locale of locales.filter((l) => !FULL.has(l))) {
  for (const file of files(at('content', 'blog', locale))) {
    const a = shape(fs.readFileSync(at('content', 'blog', 'en', path.basename(file)), 'utf8'))
    const b = shape(fs.readFileSync(file, 'utf8'))
    for (const k of Object.keys(a)) if (a[k] !== b[k]) problems.push(`${locale}/${path.basename(file)}: ${k} differ from English`)
  }
}

if (problems.length) {
  console.error(problems.join('\n'))
  console.error(`\n${problems.length} problem(s)`)
  process.exit(1)
}
console.log(`Translations OK: ${locales.join(', ')}`)
