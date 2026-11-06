import { HomePage } from '@/components/site-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('et', '/', "Toote-, äri- ja AI juhtimine", "Praktilised ülesanded, ajutine juhtimine ning äri- ja AI töötoad tegutsevate ettevõtete juhtidele. Agentkaubandus OfferSignali kaudu.")
export default function Page() { return <HomePage locale="et" /> }
