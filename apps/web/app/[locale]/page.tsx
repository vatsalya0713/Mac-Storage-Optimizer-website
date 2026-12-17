import { getTranslations } from 'next-intl/server'
import { JsonLd } from '@/components/site/JsonLd'
import HomeContent, { type HomeGuide } from './HomeContent'
import { getPostFrontmatter } from '@/lib/blog'
import { familyPlanEnabled } from '@/lib/plans'

// Hand-picked guides shown on the home page: the questions most people
// arrive with. A slug missing in a language is simply left out.
const HOME_GUIDES = [
  'startup-disk-almost-full-mac',
  'how-to-clear-system-data-mac',
  'see-ram-usage-mac-menu-bar',
  'find-app-slowing-down-mac',
  'find-pdf-files-mac',
  'macbook-memory-cleaner',
  'speed-up-mac',
  'macbook-storage-cleaner',
]

// Server wrapper so the home FAQ's structured data is emitted only here,
// alongside the FAQ visitors actually see (it used to be injected site-wide
// from the layout, which Google treats as markup that doesn't match the page).
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'faq' })
  const items = t.raw('items') as { q: string; a: string }[]
  const guides: HomeGuide[] = HOME_GUIDES.flatMap((slug) => {
    const fm = getPostFrontmatter(locale, slug)
    return fm ? [{ slug, title: fm.title, description: fm.description }] : []
  })

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          inLanguage: locale,
          mainEntity: items.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
      <HomeContent familyEnabled={familyPlanEnabled()} guides={guides} />
    </>
  )
}
