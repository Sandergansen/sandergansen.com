import { SocialPage } from '@/components/social-page'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('et', '/social-notes', "Avaldatud LinkedIni ja Facebooki märkmed", "Algsed avaldatud sotsiaalkirjutised praktilisest AI-st, agentkaubandusest, kommertsinfost ja tooteärist.")
export default function Page() { return <SocialPage locale="et" /> }
