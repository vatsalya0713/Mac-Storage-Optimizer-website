import type { Metadata } from 'next'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

// English-only by design, same as /free-mac-cleaner, /vs/cleanmymac, and
// the blog — no `languages` alternates so untranslated locale URLs aren't
// advertised as duplicate content.
export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How MacDiskCleaner handles your data: on-device scanning, what the license check and the anonymous usage count send, and how to ask for deletion.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-32 pb-32 px-6">
      <div className="max-w-[720px] mx-auto prose prose-lg prose-headings:font-bold">
        <h1>Privacy Policy</h1>
        <p className="text-[14px] text-[#6E6E73]">Last updated: December 2026</p>

        <h2>What we collect</h2>
        <p>
          When you purchase MacDiskCleaner Pro, we collect your email address and name to generate and deliver
          your license key, and to provide support. Payment details are handled entirely by our payment
          processor, Dodo Payments — we never see or store your card details.
        </p>

        <h2>What the app itself accesses</h2>
        <p>
          MacDiskCleaner runs locally on your Mac and scans your file system to identify junk files, duplicates,
          and large files. It does not upload your file contents, file names, or scan results to our servers.
          The only network requests the app makes are: activating, validating and deactivating your license key; starting a purchase and receiving the key for it; reporting how many bytes of free cleanup this Mac has used (so the free allowance can&apos;t be reset); checking macdiskcleaner.com for a newer version; and, unless you turn it off, one anonymous usage ping a day (see below). These use an anonymous, one-way hashed device identifier — never your hardware serial or file information. The app contains no advertising or third-party analytics, and scan results and settings stay on your Mac.
        </p>

        <h2>Anonymous usage count</h2>
        <p>
          From version 1.2.0, the app tells us once a day that it is in use, so we know roughly how many people use
          MacDiskCleaner and which versions to support. The ping contains only: a random-looking install ID (a salted
          one-way hash that can&apos;t be linked to your license or hardware), the app version, the macOS version, the
          app&apos;s language and whether the Mac is on the Free or Pro plan. The country is read from the connection by
          our host; the IP address itself is not stored. You can turn this off at any time in the app under Settings ▸
          Privacy ▸ &quot;Share anonymous usage count&quot;.
        </p>

        <h2>Data we store</h2>
        <p>
          We store your license key, the email address associated with it, and an anonymous hashed device identifier for the
          Mac you've activated it on (used only to enforce the one-Mac-per-license limit). This data is kept for
          as long as your license is active, or as required by law.
        </p>

        <h2>This website</h2>
        <p>
          macdiskcleaner.com uses Google Analytics to understand which pages are useful, but only if you click
          &quot;Accept&quot; on the analytics notice; until then it stays off. We do not use advertising cookies and never
          sell data. You can change your mind by clearing this site&apos;s data in your browser.
        </p>
        <p>
          Downloading the app is logged for basic usage counts: the country/region/city your connection appears to
          come from, and a one-way cryptographic hash of your IP address (not the address itself, and not
          reversible) so the same download isn&apos;t double-counted. This applies regardless of the analytics
          choice above, since it isn&apos;t a cookie and identifies no one individually.
        </p>

        <h2>Third parties</h2>
        <p>
          We use Dodo Payments (payment processing), Resend (transactional email), and Supabase (database
          hosting) to operate MacDiskCleaner. Each processes only the minimum data needed for their function.
        </p>

        <h2>Your rights</h2>
        <p>
          You can request a copy of your data or ask us to delete it at any time by sending a message on
          our Contact page (macdiskcleaner.com/contact).
        </p>
      </div>
      </main>
      <Footer />
    </>
  )
}
