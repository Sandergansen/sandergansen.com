import { AboutPage } from '@/components/about-page'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata(
  'et',
  '/about',
  'Sander Gansen: minu taust ja töö',
  'Olen ehitanud tooteid, juhtinud kommertstiime ja korraldanud rahvusvahelisi sündmusi. Kirjutan oma ettevõtlus- ja AI kogemusest ning sellest, mis mind väljaspool tööd huvitab.',
)

export default function Page() {
  return <AboutPage locale="et" />
}
