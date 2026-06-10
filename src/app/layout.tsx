import type { Metadata, Viewport } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://helixpay.io'),
  title: {
    default: 'Helix — Global Payment Infrastructure',
    template: '%s | Helix',
  },
  description: 'Accept payments anywhere. Move money everywhere. Helix is the payment infrastructure platform built for modern businesses — global coverage, sub-100ms processing, developer-first APIs.',
  keywords: ['payment gateway', 'payment processing', 'fintech', 'global payments', 'payment API', 'online payments', 'helix payments'],
  authors: [{ name: 'Helix Technologies' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://helixpay.io',
    siteName: 'Helix',
    title: 'Helix — Global Payment Infrastructure',
    description: 'Accept payments anywhere. Move money everywhere.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Helix Payment Platform' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Helix — Global Payment Infrastructure',
    description: 'Accept payments anywhere. Move money everywhere.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#04050d',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
