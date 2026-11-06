'use client'
import {usePathname} from 'next/navigation'
import {ConsentManager} from '@/components/consent-manager'
import {ScrollRestoration} from '@/components/scroll-restoration'
export function GlobalControls(){const pathname=usePathname();const locale=pathname==='/et'||pathname.startsWith('/et/')?'et':'en';return <><ScrollRestoration/><ConsentManager locale={locale}/></>}
