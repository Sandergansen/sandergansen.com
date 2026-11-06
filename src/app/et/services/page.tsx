import { ServicesPage } from '@/components/service-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('et', '/services', 'Juhi ülesanded ja teised koostöövõimalused', 'Üks ülesanne, ajutine juhtimine või äri- ja AI töötuba. Arutame ka äridisaini, turundust, investorsuhteid, nõustamist ning esinemisi.')
export default function Page() { return <ServicesPage locale="et" /> }
