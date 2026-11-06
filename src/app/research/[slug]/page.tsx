import { notFound } from 'next/navigation'
import { ArticlePage } from '@/components/article-pages'
import { getResearchRouteSlugs, getResearchPost } from '@/lib/writing'
import { articleMetadata } from '@/lib/metadata'
export const dynamicParams = false
type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return getResearchRouteSlugs('en').map(slug=>({slug})) }
export async function generateMetadata({params}: Props) { const {slug}=await params;const post=await getResearchPost('en',slug);if(!post) notFound();return articleMetadata('en','/research',post) }
export default async function Page({params}: Props) { const {slug}=await params;return <ArticlePage locale="en" slug={slug} research /> }
