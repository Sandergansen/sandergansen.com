import { SelectedWorkOverview } from '@/components/selected-work-pages'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata(
  'et',
  '/projects',
  'Valitud töö: projektid, mille ehitamisse olen panustanud',
  'Minu töö Robotexi, Shipitwise’i, Springrise’i, Kiri, WOF Labsi, BananaConfi, BooksSharki ja Perxifyga. Kirjutan nende projektide otsustest ja oma kogemusest.',
)

export default function Page() {
  return <SelectedWorkOverview locale="et" />
}
