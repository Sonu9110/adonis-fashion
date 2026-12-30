import type { Metadata, Viewport } from 'next'
import { Bodoni_Moda, Inter } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/SmoothScroll'
import Cursor from '@/components/Cursor'
import InteractionGuards from '@/components/InteractionGuards'
import { SITE } from '@/lib/site'

const display = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: false,
})

const sans = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://adonisfashion.in'),
  icons: { icon: '/adonis-fashion-logo.png' },
  title: {
    default: 'Adonis Fashion — Premium Menswear in Raichur | Up to 40% Off',
    template: '%s | Adonis Fashion Raichur',
  },
  description:
    'Adonis Fashion, Gandhi Chowk, Raichur. Levi’s, U.S. Polo Assn. & Rare Rabbit under one roof. Up to 40% off. Shop on WhatsApp.',
  keywords: [
    'Adonis Fashion',
    'Raichur fashion',
    'menswear Raichur',
    "Levi's Raichur",
    'U.S. Polo Assn. Raichur',
    'Rare Rabbit Raichur',
    'clothing store Raichur',
    'Gandhi Chowk Raichur',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE.name,
    title: 'Adonis Fashion — Premium Menswear in Raichur',
    description:
      'Levi’s, U.S. Polo Assn. & Rare Rabbit. Up to 40% off. Beside Bank of Maharashtra, Gandhi Chowk, Raichur.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Adonis Fashion — Premium Menswear in Raichur',
    description: 'Levi’s, U.S. Polo Assn. & Rare Rabbit. Up to 40% off.',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#08080A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">
        <SmoothScroll>{children}</SmoothScroll>
        <Cursor />
        <InteractionGuards />
        <div className="grain-overlay" aria-hidden />
      </body>
    </html>
  )
}
