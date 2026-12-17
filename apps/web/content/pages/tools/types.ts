import type { FaqItem } from '@/components/site/FaqSection'
import type { Cell } from '@/content/pages/vs'

// Copy for one feature landing page (rendered by components/site/ToolLanding).
// Competitor cells only name the three apps already covered by the /vs/*
// pages, using the same publicly listed facts.
export type ToolCopy = {
  metaTitle: string
  metaDescription: string
  keywords: string[]
  breadcrumb: string
  h1: string
  h1Accent: string
  lead: string
  heroPoints: string[]
  imageAlt: string
  whatIsTitle: string
  whatIsText: string
  featuresTitle: string
  featuresLead: string
  features: { title: string; text: string; pro?: boolean }[]
  stepsTitle: string
  steps: { title: string; text: string }[]
  compareTitle: string
  compareLead: string
  rows: { label: string; values: Cell[] }[]
  faq: FaqItem[]
  related: { href: string; label: string }[]
  ctaTitle: string
  ctaText: string
  /** Optional homepage-style numbers shown under the screenshot. */
  stats?: { value: string; label: string }[]
  /** Optional "what it finds" cards with a typical size for each item. */
  highlights?: { title: string; lead: string; items: { title: string; size: string; text: string }[] }
  /** Optional long-form guide (several H2 sections) for in-depth pages. */
  guide?: {
    title: string
    lead: string
    sections: { h: string; p: string[]; list?: string[]; after?: string[] }[]
    ctaTitle: string
    ctaText: string
  }
}

export type ToolImage = { src: string; width: number; height: number }

export const TOOL_COLUMNS = ['MacDiskCleaner', 'CleanMyMac', 'OnyX', 'DaisyDisk'] as const
