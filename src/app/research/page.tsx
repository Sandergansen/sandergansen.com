import { WritingPage } from '@/components/article-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('en', '/research', "Agentic Commerce & B2B Buying Research", "Source-linked research briefs for executives: agentic commerce, commercial facts, industrial buying, controlled workflows and practical next steps.")
export default function Page() { return <WritingPage locale="en" research /> }
