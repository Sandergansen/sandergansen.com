import { PressWritingPage } from '@/components/press-writing'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata(
  'en',
  '/writing/press',
  'Sander Gansen in the Media | Press & Published Opinions',
  '26 press links: original headlines, source dates and publishers. Opinion pieces by Sander Gansen alongside interviews and reporting about his work.'
)

export default function Page() {
  return <PressWritingPage locale="en" />
}
