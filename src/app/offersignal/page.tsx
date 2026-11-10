import { OfferSignalPage } from '@/components/offersignal-page'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata(
  'en',
  '/offersignal',
  'OfferSignal: commercial data and AI for manufacturers',
  'Four reviewed stages: data diagnostics, reusable data, technical discovery and an external purchasing-agent enquiry pilot. Humans approve final offers.',
)

export default function Page() {
  return <OfferSignalPage locale="en" />
}
