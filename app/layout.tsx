import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google'
import GaPageTracker from '@/components/GaPageTracker'
import CookieBanner from '@/components/consent/CookieBanner'
import SmoothScroll from '@/components/SmoothScroll'
import { OG_IMAGE } from '@/lib/site'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: 'variable',
  axes: ['opsz', 'SOFT', 'WONK'],
  style: ['normal', 'italic'],
})

// Preview and local builds must never be indexed (production is the only
// deployment where VERCEL_ENV is "production"; unset means a local build).
// SITE_ENV does the same job off Vercel: set it to anything but "production"
// when building a staging deployment.
const deployEnv = process.env.SITE_ENV || process.env.VERCEL_ENV
const isProduction = !deployEnv || deployEnv === 'production'

export const metadata: Metadata = {
  metadataBase: new URL('https://williamlangdown.com'),
  ...(isProduction ? {} : { robots: { index: false, follow: false } }),
  title: 'Workflow Automation & Software Consultant | William Langdown',
  description:
    'Independent technology consultant in Somerset working UK-wide. Advice, software setup and support, workflow automation, integrations and custom software.',
  // No canonical here: pages without their own would all claim to be the homepage.
  icons: {
    icon: '/favicon.ico',
    apple: '/favicon.ico',
  },
  // ChatGPT business profile ownership check.
  other: {
    'business-profile-verification': 'u0fXgytYLBM11Gureo4ysGEX1uimUY62Y5kpV9-6YBg',
  },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Workflow Automation & Software Consultant | William Langdown',
    description:
      'Independent technology consultant in Somerset working UK-wide. Advice, software setup and support, workflow automation, integrations and custom software.',
    url: 'https://williamlangdown.com',
    siteName: 'William Langdown',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Workflow Automation & Software Consultant | William Langdown',
    description:
      'Independent technology consultant in Somerset working UK-wide. Advice, software setup and support, workflow automation, integrations and custom software.',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      // The stylesheet sets scroll-behavior: smooth. Without this attribute
      // Next also scrolls smoothly during route changes, so a new page
      // appears to open partway down while it animates from the old offset.
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >

      <body
        className="font-sans antialiased bg-surface text-ink"
        suppressHydrationWarning
      >
        <GaPageTracker />
        <SmoothScroll />
        {children}
        <CookieBanner />
      </body>
    </html>
  )
}