import { SocialPage } from '@/components/social-page'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('en', '/social-notes', "Published LinkedIn & Facebook Notes", "Original published social writing on practical AI, agentic commerce, commercial information and product business.")
export default function Page() { return <SocialPage locale="en" /> }
