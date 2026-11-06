import { WritingPage } from '@/components/article-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('et', '/research', "Agentkaubanduse ja B2B ostmise uurimused", "Allikaviidetega uurimuslood juhtidele: agentkaubandus, kommertsfaktid, tööstuslik ostmine, kontrollitud töövood ja praktilised järgmised sammud.")
export default function Page() { return <WritingPage locale="et" research /> }
