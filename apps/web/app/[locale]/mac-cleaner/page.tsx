import type { Metadata } from 'next'
import Image from 'next/image'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Check, ChevronRight, ShieldCheck } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { pick } from '@/lib/localized'
import { absoluteUrl, pageMetadata } from '@/lib/seo'
import { macCleanerCopy } from '@/content/pages/mac-cleaner'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { PageHero } from '@/components/site/PageHero'
import { FaqSection } from '@/components/site/FaqSection'
import { DownloadCTA } from '@/components/site/DownloadCTA'
import { DownloadButton } from '@/components/site/DownloadButton'
import { CellView } from '@/components/site/ComparisonPage'
import { JsonLd } from '@/components/site/JsonLd'
import { languageTag } from '@/i18n/locales'

const PATH = '/mac-cleaner'
type Params = { locale: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params
  const c = pick(macCleanerCopy, locale)
  return pageMetadata({ locale, pathname: PATH, title: c.metaTitle, description: c.metaDescription, keywords: c.keywords })
}

export default async function MacCleanerPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('common')
  const c = pick(macCleanerCopy, locale)

  return (
    <>
      <Navbar />
      {/* Ties this page to the site-wide SoftwareApplication entity, so AI
          answers and search engines read it as the product page for the term. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${absoluteUrl(locale, PATH)}#webpage`,
          url: absoluteUrl(locale, PATH),
          name: c.metaTitle,
          description: c.metaDescription,
          inLanguage: languageTag(locale),
          isPartOf: { '@id': 'https://www.macdiskcleaner.com/#website' },
          about: { '@id': `${absoluteUrl(locale, '/').replace(/\/$/, '')}/#software` },
          primaryImageOfPage: 'https://www.macdiskcleaner.com/real-app-dashboard.png',
        }}
      />
      <main className="min-h-screen bg-white break-words hyphens-auto">
        <PageHero
          locale={locale}
          pathname={PATH}
          homeLabel={t('home')}
          crumb={c.breadcrumb}
          title={c.h1}
          accent={c.h1Accent}
          lead={c.lead}
          downloadLabel={t('downloadForMac')}
        >
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-[#6E6E73]">
            {c.heroPoints.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <Check size={15} className="text-[#34C759]" strokeWidth={2.5} /> {p}
              </li>
            ))}
          </ul>
        </PageHero>

        <section className="px-6 pb-20">
          <div className="max-w-[1000px] mx-auto">
            <Image
              src="/real-app-dashboard.png"
              alt={c.heroImageAlt}
              width={1500}
              height={1049}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1040px) 100vw, 1000px"
              className="w-full h-auto rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-[rgba(0,0,0,0.06)]"
            />
          </div>
        </section>

        {/* Quick answer block: a short, quotable definition for AI answers. */}
        <section className="px-6 pb-20">
          <div className="max-w-[760px] mx-auto bento-card p-7 border-s-4 border-s-[#007AFF]">
            <h2 className="text-[20px] font-bold text-[#1D1D1F] mb-2">{c.whatIsTitle}</h2>
            <p className="text-[16px] text-[#3A3A3C] leading-relaxed">{c.whatIsText}</p>
          </div>
        </section>

        <section className="py-24 bg-[#F5F5F7] px-6">
          <div className="max-w-[1000px] mx-auto">
            <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight text-[#1D1D1F] mb-3 text-center">{c.cleansTitle}</h2>
            <p className="text-[16px] text-[#6E6E73] text-center mb-12 max-w-[600px] mx-auto">{c.cleansLead}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {c.cleans.map((item) => (
                <div key={item.title} className="bento-card p-7">
                  <h3 className="text-[17px] font-bold text-[#1D1D1F] mb-2">
                    {item.title}
                    {item.pro && <span className="ms-2 align-middle text-[11px] font-semibold text-[#007AFF] bg-[#EBF4FF] px-1.5 py-0.5 rounded">PRO</span>}
                  </h3>
                  <p className="text-[14px] text-[#6E6E73] leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-6">
          <div className="max-w-[900px] mx-auto">
            <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight text-[#1D1D1F] mb-3 text-center">{c.bestTitle}</h2>
            <p className="text-[16px] text-[#6E6E73] text-center mb-12 max-w-[620px] mx-auto">{c.bestLead}</p>
            <ol className="space-y-4">
              {c.criteria.map((cr, i) => (
                <li key={cr.title} className="bento-card p-6 flex gap-5">
                  <span className="w-9 h-9 rounded-full bg-[#EBF4FF] text-[#007AFF] font-bold text-[15px] flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-bold text-[#1D1D1F] mb-1">{cr.title}</h3>
                    <p className="text-[14px] text-[#6E6E73] leading-relaxed">{cr.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-24 bg-[#F5F5F7] px-6">
          <div className="max-w-[1000px] mx-auto">
            <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight text-[#1D1D1F] mb-3 text-center">{c.compareTitle}</h2>
            <p className="text-[16px] text-[#6E6E73] text-center mb-10 max-w-[620px] mx-auto">{c.compareLead}</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bento-card overflow-hidden min-w-[680px]">
                <thead>
                  <tr className="bg-white border-b border-[rgba(0,0,0,0.06)]">
                    <th className="text-start p-4 text-[13px] font-semibold text-[#6E6E73]">&nbsp;</th>
                    {c.columns.map((col, i) => (
                      <th key={col} scope="col" className={`p-4 text-[14px] font-bold ${i === 0 ? 'text-[#007AFF]' : 'text-[#1D1D1F]'}`}>
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.rows.map((row) => (
                    <tr key={row.label} className="border-b border-[rgba(0,0,0,0.06)] last:border-0 bg-white">
                      <th scope="row" className="p-4 text-start text-[14px] text-[#1D1D1F] font-medium">{row.label}</th>
                      {row.values.map((v, i) => (
                        <td key={i} className="p-4 text-center">
                          <CellView value={v} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[12px] text-[#9A9A9E] mt-3">{c.tableNote}</p>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {c.compareLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex items-center gap-1 text-[14px] font-semibold text-[#007AFF] hover:underline">
                    <ChevronRight size={14} /> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-24 px-6">
          <div className="max-w-[900px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bento-card p-8">
              <h2 className="text-[20px] font-bold text-[#1D1D1F] mb-4">{c.freeTitle}</h2>
              <ul className="space-y-3 mb-6">
                {c.freeFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px] text-[#1D1D1F]">
                    <Check size={16} className="text-[#34C759] flex-shrink-0 mt-0.5" strokeWidth={2.5} /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/free-mac-cleaner" className="text-[14px] font-semibold text-[#007AFF] flex items-center gap-1">
                {c.freeLink} <ChevronRight size={14} />
              </Link>
            </div>
            <div className="bento-card p-8">
              <h2 className="text-[20px] font-bold text-[#1D1D1F] mb-4">{c.proTitle}</h2>
              <ul className="space-y-3 mb-6">
                {c.proFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px] text-[#1D1D1F]">
                    <Check size={16} className="text-[#007AFF] flex-shrink-0 mt-0.5" strokeWidth={2.5} /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="text-[14px] font-semibold text-[#007AFF] flex items-center gap-1">
                {c.proLink} <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24 bg-[#F5F5F7] px-6">
          <div className="max-w-[1000px] mx-auto">
            <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight text-[#1D1D1F] mb-12 text-center">{c.howTitle}</h2>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
              {c.steps.map((s, i) => (
                <li key={s.title} className="bento-card p-7">
                  <span className="text-[13px] font-bold text-[#007AFF]">{i + 1}</span>
                  <h3 className="text-[17px] font-bold text-[#1D1D1F] mt-1 mb-2">{s.title}</h3>
                  <p className="text-[14px] text-[#6E6E73] leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Image
                src="/real-app-duplicates-v2.png"
                alt={c.duplicatesImageAlt}
                width={1498}
                height={1050}
                sizes="(max-width: 768px) 100vw, 500px"
                className="w-full h-auto rounded-xl border border-[rgba(0,0,0,0.06)]"
              />
              <Image
                src="/real-app-cleanup-v3.png"
                alt={c.cleanupImageAlt}
                width={1531}
                height={1027}
                sizes="(max-width: 768px) 100vw, 500px"
                className="w-full h-auto rounded-xl border border-[rgba(0,0,0,0.06)]"
              />
            </div>
            <div className="text-center mt-12">
              <DownloadButton size="lg" label={t('downloadForMac')} />
            </div>
          </div>
        </section>

        <section className="py-24 px-6">
          <div className="max-w-[760px] mx-auto bento-card p-8 flex gap-5">
            <ShieldCheck size={28} className="text-[#34C759] flex-shrink-0" />
            <div>
              <h2 className="text-[20px] font-bold text-[#1D1D1F] mb-2">{c.safetyTitle}</h2>
              <p className="text-[15px] text-[#6E6E73] leading-relaxed mb-3">{c.safetyText}</p>
              <Link href="/security" className="text-[14px] font-semibold text-[#007AFF] flex items-center gap-1">
                {c.safetyLink} <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#F5F5F7] px-6">
          <div className="max-w-[720px] mx-auto">
            <FaqSection items={c.faq} title={t('faqTitle')} />
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-[720px] mx-auto">
            <h2 className="text-[20px] font-bold text-[#1D1D1F] mb-4">{t('relatedTitle')}</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-12">
              {c.guides.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex items-center gap-1 text-[14px] font-semibold text-[#007AFF] hover:underline">
                    <ChevronRight size={14} /> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <DownloadCTA title={c.ctaTitle} text={c.ctaText} variant="highlight" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
