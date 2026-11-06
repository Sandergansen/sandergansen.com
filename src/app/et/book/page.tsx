import { BookPage } from '@/components/site-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('et', '/book', "Arutame sinu juhtimisprioriteeti", "Broneeri 25-minutiline vestlus Sander Ganseniga piiritletud ülesande, ajutise vastutuse, äri- ja AI töötoa või OfferSignali teemal.")
export default function Page() { return <BookPage locale="et" /> }
