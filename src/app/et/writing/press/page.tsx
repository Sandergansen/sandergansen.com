import { PressWritingPage } from '@/components/press-writing'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata(
  'et',
  '/writing/press',
  'Sander Gansen meedias | Kajastused ja arvamuslood',
  '26 meedialinki: algsed pealkirjad, antud kuupäevad ja väljaanded. Sander Ganseni arvamuslood ning intervjuud ja kajastused tema tööst.'
)

export default function Page() {
  return <PressWritingPage locale="et" />
}
