import type { Metadata, Viewport } from 'next'
import { GlobalControls } from '@/components/global-controls'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://sandergansen.com'),
  title: {
    default: 'Sander Gansen - Product, AI & Market Leadership',
    template: '%s - Sander Gansen',
  },
  description:
    'Hands-on assignments, interim leadership and focused Business & AI Workshops for executives of established companies. Agentic commerce through OfferSignal.',
  applicationName: 'Sander Gansen',
  authors: [{ name: 'Sander Gansen' }],
  creator: 'Sander Gansen',
  manifest: '/manifest.json',
  icons: { icon: '/favicon.svg', apple: '/apple-touch-icon.png' },
  openGraph: {
    type: 'website',
    siteName: 'Sander Gansen',
    locale: 'en_GB',
    images: [{ url: '/share-card.png', width: 1200, height: 630, alt: 'Sander Gansen - Executive assignments, interim leadership & practical AI' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/share-card.png'],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#651d36',
  colorScheme: 'light',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}<GlobalControls /></body>
    </html>
  )
}
