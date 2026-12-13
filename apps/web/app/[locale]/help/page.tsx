import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { ChevronRight, Rocket, ShieldCheck, Wand2, KeyRound, Wrench, Lock, Mail, BookOpen } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { pick } from '@/lib/localized'
import { pageMetadata } from '@/lib/seo'
import { helpCopy, type HelpTopicId } from '@/content/pages/help'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { PageHero } from '@/components/site/PageHero'
import { JsonLd } from '@/components/site/JsonLd'
import { DownloadCTA } from '@/components/site/DownloadCTA'

const PATH = '/help'
const ICONS: Record<HelpTopicId, typeof Rocket> = {
  start: Rocket,
  cleaning: ShieldCheck,
  auto: Wand2,
  pro: KeyRound,
  trouble: Wrench,
  privacy: Lock,
}
type Params = { locale: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params
  const c = pick(helpCopy, locale)
  return pageMetadata({ locale, pathname: PATH, title: c.metaTitle, description: c.metaDescription })
}

export default async function HelpPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('common')
  const c = pick(helpCopy, locale)
  const allItems = c.topics.flatMap((topic) => topic.items)

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white break-words hyphens-auto">
        {/* One FAQPage for the whole page, matching the visible questions below. */}
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: allItems.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }}
        />
        <PageHero
          locale={locale}
          pathname={PATH}
          homeLabel={t('home')}
          crumb={c.breadcrumb}
          title={c.h1}
          accent={c.h1Accent}
          lead={c.lead}
          downloadLabel={t('downloadForMac')}
        />

        <section className="py-16 bg-[#F5F5F7] px-6">
          <div className="max-w-[1000px] mx-auto">
            <h2 className="text-[24px] font-extrabold tracking-tight text-[#1D1D1F] mb-8 text-center">{c.topicsTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {c.topics.map((topic) => {
                const Icon = ICONS[topic.id]
                return (
                  <a key={topic.id} href={`#${topic.id}`} className="bento-card p-6 group block">
                    <div className="w-10 h-10 rounded-xl bg-[#007AFF]/10 flex items-center justify-center mb-4">
                      <Icon size={19} className="text-[#007AFF]" />
                    </div>
                    <h3 className="text-[16px] font-bold text-[#1D1D1F] mb-1 flex items-center gap-1">
                      {topic.title}
                      <ChevronRight size={15} className="text-[#6E6E73] transition-transform group-hover:translate-x-0.5" />
                    </h3>
                    <p className="text-[14px] text-[#6E6E73]">{topic.summary}</p>
                  </a>
                )
              })}
            </div>
          </div>
        </section>

        <section className="py-16 px-6">
          <div className="max-w-[760px] mx-auto space-y-14">
            {c.topics.map((topic) => {
              const Icon = ICONS[topic.id]
              return (
                <div key={topic.id} id={topic.id} className="scroll-mt-28">
                  <h2 className="text-[24px] font-extrabold tracking-tight text-[#1D1D1F] mb-4 flex items-center gap-3">
                    <Icon size={22} className="text-[#007AFF]" />
                    {topic.title}
                  </h2>
                  <div className="divide-y divide-[rgba(0,0,0,0.06)] border-y border-[rgba(0,0,0,0.06)]">
                    {topic.items.map((f) => (
                      <details key={f.q} className="group py-5 cursor-pointer">
                        <summary className="flex justify-between items-center gap-4 text-[16px] font-semibold text-[#1D1D1F] list-none">
                          {f.q}
                          <ChevronRight size={17} className="text-[#6E6E73] flex-shrink-0 transition-transform group-open:rotate-90" />
                        </summary>
                        <p className="mt-3 text-[15px] text-[#6E6E73] leading-relaxed">{f.a}</p>
                      </details>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="pb-20 px-6">
          <div className="max-w-[760px] mx-auto bento-card p-8 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#007AFF]/10 flex items-center justify-center mx-auto mb-4">
              <Mail size={22} className="text-[#007AFF]" />
            </div>
            <h2 className="text-[22px] font-extrabold text-[#1D1D1F] mb-2">{c.contactTitle}</h2>
            <p className="text-[15px] text-[#6E6E73] mb-6">{c.contactText}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-[#007AFF] hover:bg-[#0066D6] text-white text-[15px] font-semibold px-5 py-2.5 rounded-full transition-colors">
                <Mail size={16} /> {c.contactButton}
              </Link>
              <Link href="/blog" className="inline-flex items-center gap-2 bg-[#F5F5F7] hover:bg-[#EBEBF0] text-[#1D1D1F] text-[15px] font-semibold px-5 py-2.5 rounded-full transition-colors">
                <BookOpen size={16} /> {c.guidesLink}
              </Link>
            </div>
          </div>
        </section>

        <DownloadCTA />
      </main>
      <Footer />
    </>
  )
}
