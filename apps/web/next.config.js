const createNextIntlPlugin = require('next-intl/plugin')

const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'" },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [],
  },
  // English lives at the root. Send /en URLs there with a permanent (308)
  // redirect; the locale middleware alone would answer 307 (temporary).
  async redirects() {
    return [
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/:path*', destination: '/:path*', permanent: true },
    ]
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // The app's updater and the download button must never see a stale build.
      {
        source: '/downloads/latest.json',
        headers: [{ key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' }],
      },
      {
        source: '/install.sh',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, must-revalidate' },
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
        ],
      },
      {
        // Content-Disposition: attachment forces an actual download in every
        // browser — without it some browsers try to handle the file inline
        // (they can't render a .dmg, so behavior is inconsistent) instead of
        // just saving it, which looked like "downloading does nothing".
        source: '/downloads/MacDiskCleaner.dmg',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, must-revalidate' },
          { key: 'Content-Disposition', value: 'attachment; filename="MacDiskCleaner.dmg"' },
        ],
      },
      {
        source: '/downloads/MacDiskCleaner-:version.dmg',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          { key: 'Content-Disposition', value: 'attachment; filename="MacDiskCleaner.dmg"' },
        ],
      },
    ]
  },
}

module.exports = withNextIntl(nextConfig)
