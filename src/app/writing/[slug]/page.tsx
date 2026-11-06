import { notFound } from 'next/navigation'
import { ArticlePage } from '@/components/article-pages'
import { getWritingPosts, getPost } from '@/lib/writing'
import { articleMetadata } from '@/lib/metadata'
export const dynamicParams = false
type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return getWritingPosts('en').map(post=>({slug:post.slug})) }
export async function generateMetadata({params}: Props) { const {slug}=await params;const post=await getPost('en',slug);if(!post) notFound();return articleMetadata('en','/writing',post) }
export default async function Page({params}: Props) { const {slug}=await params;return <ArticlePage locale="en" slug={slug} /> }
