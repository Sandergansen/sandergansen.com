import { WritingPage } from '@/components/article-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('en', '/writing', "Writing on Commerce, AI & Leadership", "Long-form essays and historical writing on agentic commerce, applied AI, B2B buying and the experience of building real product businesses.")
export default function Page() { return <WritingPage locale="en" /> }
