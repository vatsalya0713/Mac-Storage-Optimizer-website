import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Check, ChevronRight, ShieldCheck } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { pick } from '@/lib/localized'
import { absoluteUrl } from '@/lib/seo'
import { macCleanerCopy } from '@/content/pages/mac-cleaner'
import { TOOL_COLUMNS, type ToolCopy, type ToolImage } from '@/content/pages/tools/types'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { PageHero } from '@/components/site/PageHero'
import { FaqSection } from '@/components/site/FaqSection'
import { DownloadCTA } from '@/components/site/DownloadCTA'
import { DownloadButton } from '@/components/site/DownloadButton'
import { CellView } from '@/components/site/ComparisonPage'
import { JsonLd } from '@/components/site/JsonLd'
import { languageTag } from '@/i18n/locales'

/**
 * Shared layout for the feature landing pages (disk analyzer, uninstaller,
 * duplicate finder…). Each page brings its own copy and screenshot; the
 * free/pro boxes, safety note and comparison footnote are the same facts as
 * the main /mac-cleaner page, so they are taken from there and stay in sync.
 */
export async function ToolLanding({
  locale,
  path,
  copy: c,
  image,
}: {
  locale: string
  path: string
  copy: ToolCopy
  image: ToolImage
}) {
  const t = await getTranslations('common')
  const shared = pick(macCleanerCopy, locale)
  const url = absoluteUrl(locale, path)

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${url}#webpage`,
          url,
          name: c.metaTitle,
          description: c.metaDescription,
          inLanguage: languageTag(locale),
          isPartOf: { '@id': 'https://www.macdiskcleaner.com/#website' },
          about: { '@id': `${absoluteUrl(locale, '/').replace(/\/$/, '')}/#software` },
          primaryImageOfPage: `https://www.macdiskcleaner.com${image.src}`,
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: c.stepsTitle,
          inLanguage: languageTag(locale),
          step: c.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })),
        }}
      />
      <main className="min-h-screen bg-white break-words hyphens-auto">
        <PageHero
          locale={locale}
          pathname={path}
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
              src={image.src}
              alt={c.imageAlt}
              width={image.width}
              height={image.height}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1040px) 100vw, 1000px"
              className="w-full h-auto rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-[rgba(0,0,0,0.06)]"
            />
            {c.stats && (
              <dl className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
                {c.stats.map((s) => (
                  <div key={s.label} className="bento-card p-5 text-center">
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <span className="block text-[26px] sm:text-[30px] font-extrabold tracking-tight text-[#007AFF]">{s.value}</span>
                      <span className="block text-[13px] text-[#6E6E73] mt-1 leading-snug">{s.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>

        {/* Short, quotable answer for search snippets and AI answers. */}
        <section className="px-6 pb-20">
          <div className="max-w-[760px] mx-auto bento-card p-7 border-s-4 border-s-[#007AFF]">
            <h2 className="text-[20px] font-bold text-[#1D1D1F] mb-2">{c.whatIsTitle}</h2>
            <p className="text-[16px] text-[#3A3A3C] leading-relaxed">{c.whatIsText}</p>
          </div>
        </section>

        <section className="py-24 bg-[#F5F5F7] px-6">
          <div className="max-w-[1000px] mx-auto">
            <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight text-[#1D1D1F] mb-3 text-center">{c.featuresTitle}</h2>
            <p className="text-[16px] text-[#6E6E73] text-center mb-12 max-w-[600px] mx-auto">{c.featuresLead}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {c.features.map((item) => (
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

        {c.highlights && (
          <section className="py-24 px-6">
            <div className="max-w-[1000px] mx-auto">
              <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight text-[#1D1D1F] mb-3 text-center">{c.highlights.title}</h2>
              <p className="text-[16px] text-[#6E6E73] text-center mb-12 max-w-[640px] mx-auto">{c.highlights.lead}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {c.highlights.items.map((item) => (
                  <div key={item.title} className="bento-card p-7">
                    <p className="text-[13px] font-semibold text-[#007AFF] mb-1">{item.size}</p>
                    <h3 className="text-[17px] font-bold text-[#1D1D1F] mb-2">{item.title}</h3>
                    <p className="text-[14px] text-[#6E6E73] leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className={`py-24 px-6 ${c.highlights ? 'bg-[#F5F5F7]' : ''}`}>
          <div className="max-w-[1000px] mx-auto">
            <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight text-[#1D1D1F] mb-12 text-center">{c.stepsTitle}</h2>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {c.steps.map((s, i) => (
                <li key={s.title} className="bento-card p-7">
                  <span className="w-9 h-9 rounded-full bg-[#EBF4FF] text-[#007AFF] font-bold text-[15px] flex items-center justify-center mb-3">{i + 1}</span>
                  <h3 className="text-[17px] font-bold text-[#1D1D1F] mb-2">{s.title}</h3>
                  <p className="text-[14px] text-[#6E6E73] leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="text-center mt-12">
              <DownloadButton size="lg" label={t('downloadForMac')} />
            </div>
          </div>
        </section>

        {c.guide && (
          <section className="py-24 px-6">
            <article className="max-w-[760px] mx-auto">
              <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight text-[#1D1D1F] mb-4">{c.guide.title}</h2>
              <p className="text-[17px] text-[#3A3A3C] leading-relaxed mb-10">{c.guide.lead}</p>
              {c.guide.sections.map((sec) => (
                <div key={sec.h} className="mb-10">
                  <h3 className="text-[22px] font-bold text-[#1D1D1F] mb-3">{sec.h}</h3>
                  {sec.p.map((para) => (
                    <p key={para} className="text-[16px] text-[#3A3A3C] leading-relaxed mb-3">{para}</p>
                  ))}
                  {sec.list && (
                    <ul className="mt-2 space-y-2">
                      {sec.list.map((li) => (
                        <li key={li} className="flex items-start gap-3 text-[15px] text-[#3A3A3C] leading-relaxed">
                          <Check size={16} className="text-[#34C759] flex-shrink-0 mt-1" strokeWidth={2.5} /> <span>{li}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {sec.after?.map((para) => (
                    <p key={para} className="text-[16px] text-[#3A3A3C] leading-relaxed mt-4">{para}</p>
                  ))}
                </div>
              ))}
              <DownloadCTA title={c.guide.ctaTitle} text={c.guide.ctaText} variant="highlight" />
            </article>
          </section>
        )}

        <section className="py-24 bg-[#F5F5F7] px-6">
          <div className="max-w-[1000px] mx-auto">
            <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight text-[#1D1D1F] mb-3 text-center">{c.compareTitle}</h2>
            <p className="text-[16px] text-[#6E6E73] text-center mb-10 max-w-[620px] mx-auto">{c.compareLead}</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bento-card overflow-hidden min-w-[680px]">
                <thead>
                  <tr className="bg-white border-b border-[rgba(0,0,0,0.06)]">
                    <th className="text-start p-4 text-[13px] font-semibold text-[#6E6E73]">&nbsp;</th>
                    {TOOL_COLUMNS.map((col, i) => (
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
            <p className="text-[12px] text-[#9A9A9E] mt-3">{shared.tableNote}</p>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {shared.compareLinks.map((l) => (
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
              <h2 className="text-[20px] font-bold text-[#1D1D1F] mb-4">{shared.freeTitle}</h2>
              <ul className="space-y-3 mb-6">
                {shared.freeFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px] text-[#1D1D1F]">
                    <Check size={16} className="text-[#34C759] flex-shrink-0 mt-0.5" strokeWidth={2.5} /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/free-mac-cleaner" className="text-[14px] font-semibold text-[#007AFF] flex items-center gap-1">
                {shared.freeLink} <ChevronRight size={14} />
              </Link>
            </div>
            <div className="bento-card p-8">
              <h2 className="text-[20px] font-bold text-[#1D1D1F] mb-4">{shared.proTitle}</h2>
              <ul className="space-y-3 mb-6">
                {shared.proFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px] text-[#1D1D1F]">
                    <Check size={16} className="text-[#007AFF] flex-shrink-0 mt-0.5" strokeWidth={2.5} /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="text-[14px] font-semibold text-[#007AFF] flex items-center gap-1">
                {shared.proLink} <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        <section className="pb-24 px-6">
          <div className="max-w-[760px] mx-auto bento-card p-8 flex gap-5">
            <ShieldCheck size={28} className="text-[#34C759] flex-shrink-0" />
            <div>
              <h2 className="text-[20px] font-bold text-[#1D1D1F] mb-2">{shared.safetyTitle}</h2>
              <p className="text-[15px] text-[#6E6E73] leading-relaxed mb-3">{shared.safetyText}</p>
              <Link href="/security" className="text-[14px] font-semibold text-[#007AFF] flex items-center gap-1">
                {shared.safetyLink} <ChevronRight size={14} />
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
              {c.related.map((l) => (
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
