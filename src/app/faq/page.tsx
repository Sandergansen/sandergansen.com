import { FAQPage } from '@/components/legal-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('en', '/faq', "FAQ — Executive Services & Agentic Commerce", "Answers on executive engagements, OfferSignal, pricing, responsibilities, workshops, privacy and practical AI.")
export default function Page() { return <FAQPage locale="en" /> }
