import { OfferSignalPage } from '@/components/offersignal-page'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata(
  'en',
  '/offersignal',
  'OfferSignal: commercial data and AI for manufacturers',
  'We help manufacturers and B2B teams reuse commercial data, improve discovery and test a buyer workflow. Each step has an agreed output and its own decision to continue.',
)

export default function Page() {
  return <OfferSignalPage locale="en" />
}
