import { WritingPage } from '@/components/article-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('et', '/writing', "Kirjutised kaubandusest, AI-st ja juhtimisest", "Pikad lood ja varasemad kirjutised agentkaubandusest, rakenduslikust AI-st, B2B ostmisest ning päris tooteäride ehitamise kogemusest.")
export default function Page() { return <WritingPage locale="et" /> }
