import { FAQPage } from '@/components/legal-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('et', '/faq', "KKK - juhtimisteenused ja agentkaubandus", "Vastused juhtimiskoostöö, OfferSignali, tasude, vastutuse, töötubade, privaatsuse ja praktilise AI kohta.")
export default function Page() { return <FAQPage locale="et" /> }
