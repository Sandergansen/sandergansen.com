import { SubscribePage } from '@/components/extra-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('et', '/subscribe', "Uuendused e-postiga ja sotsiaalmeedia", "Jälgi Sander Gansenit LinkedInis, Mediumis, X-is, Instagramis ja Facebookis. Sender.neti e-postiga liitumine on ettevalmistamisel.")
export default function Page() { return <SubscribePage locale="et" /> }
