import { notFound } from 'next/navigation'
import { ArticlePage } from '@/components/article-pages'
import { getResearchRouteSlugs, getResearchPost } from '@/lib/writing'
import { articleMetadata } from '@/lib/metadata'
export const dynamicParams = false
type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return getResearchRouteSlugs('et').map(slug=>({slug})) }
export async function generateMetadata({params}: Props) { const {slug}=await params;const post=await getResearchPost('et',slug);if(!post) notFound();return articleMetadata('et','/research',post) }
export default async function Page({params}: Props) { const {slug}=await params;return <ArticlePage locale="et" slug={slug} research /> }
