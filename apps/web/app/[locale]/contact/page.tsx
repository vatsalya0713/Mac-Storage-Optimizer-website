import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { ChevronRight } from 'lucide-react'
import { pageMetadata } from '@/lib/seo'
import { Link } from '@/i18n/navigation'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { FaqSection, type FaqItem } from '@/components/site/FaqSection'
import { ContactForm } from './ContactForm'

type Params = { locale: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'contact' })
  return pageMetadata({ locale, pathname: '/contact', title: t('metaTitle'), description: t('metaDescription') })
}

export default async function ContactPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'contact' })
  const faq = t.raw('faq') as FaqItem[]
  const links = [
    { href: '/help', label: t('linkHelp') },
    { href: '/pricing', label: t('linkPricing') },
    { href: '/security', label: t('linkSecurity') },
    { href: '/downloads', label: t('linkDownloads') },
  ] as const
  return (
    <>
      <Navbar />
      <ContactForm>
        <div className="mt-16">
          <FaqSection
            items={faq}
            title={t('helpTitle')}
            headingClassName="text-[24px] font-extrabold tracking-tight text-[#1D1D1F] mb-2"
          />
          <p className="mt-4 text-[14px] text-[#6E6E73] leading-relaxed">{t('helpLead')}</p>
        </div>
        <nav aria-labelledby="contact-more-help" className="mt-12">
          <h2 id="contact-more-help" className="text-[20px] font-bold text-[#1D1D1F] mb-3">
            {t('linksTitle')}
          </h2>
          <ul className="divide-y divide-[rgba(0,0,0,0.06)] border-y border-[rgba(0,0,0,0.06)]">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex items-center justify-between gap-4 py-3.5 text-[15px] font-medium text-[#1D1D1F] hover:text-[#007AFF]"
                >
                  {l.label}
                  <ChevronRight size={16} className="text-[#6E6E73] flex-shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </ContactForm>
      <Footer />
    </>
  )
}
