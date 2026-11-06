import { OfferSignalPage } from '@/components/offersignal-page'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata(
  'et',
  '/offersignal',
  'OfferSignal: tootja kommertsandmed ja AI',
  'Aitame tootjatel ja B2B tiimidel kommertsandmeid uuesti kasutada, pakkumist leitavaks teha ning ostja töövoogu katsetada. Iga sammu järel otsustame koos, kas jätkata.',
)

export default function Page() {
  return <OfferSignalPage locale="et" />
}
