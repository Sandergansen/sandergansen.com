import Link from 'next/link'
import { pageMetadata } from '@/lib/metadata'

export const metadata = {
  ...pageMetadata('en', '/', 'Page Not Found', 'This page is not available.'),
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return <main className="article"><p className="article__meta">404</p><h1>That page is not here.</h1><p className="article__summary">Try the home page, the work, or a short conversation.</p><Link className="button button--primary" href="/">Back home</Link></main>
}
