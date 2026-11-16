import type { Metadata } from 'next'
import { NotFoundPage } from '@/components/not-found-page'

const description = 'This page is not available. Find your way back to Sander Gansen’s services, selected work, writing and research.'

export const metadata: Metadata = {
  title: { absolute: 'Page not found - Sander Gansen' },
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: null },
  openGraph: { type: 'website', title: 'Page not found - Sander Gansen', description },
  twitter: { card: 'summary_large_image', title: 'Page not found - Sander Gansen', description },
}

export default function NotFound() {
  return <NotFoundPage />
}
