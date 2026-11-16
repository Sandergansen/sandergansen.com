'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ConsentManager } from '@/components/consent-manager'
import { ScrollRestoration } from '@/components/scroll-restoration'

export function GlobalControls() {
  const pathname = usePathname()
  const [ready, setReady] = useState(false)
  useEffect(() => { setReady(true) }, [])
  const locale = pathname === '/et' || pathname.startsWith('/et/') ? 'et' : 'en'
  // Static Hosting reuses the exported English 404 for unknown Estonian URLs.
  // Mount the hidden consent dialog after hydration, using the requested route.
  return <><ScrollRestoration />{ready ? <ConsentManager locale={locale} /> : null}</>
}
