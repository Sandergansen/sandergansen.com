import { notFound } from 'next/navigation'
import { WritingPage } from '@/components/article-pages'
import { getWritingPosts } from '@/lib/writing'
import { pageMetadata } from '@/lib/metadata'
import { writingPageCount, writingPagePath } from '@/content/writing-pagination'
export const dynamicParams = false
type Props = { params: Promise<{ page: string }> }
export function generateStaticParams() {
  return Array.from({ length: writingPageCount(getWritingPosts('en').length) - 1 }, (_, i) => ({ page: String(i + 2) }))
}
function validPage(value: string) {
  const page = Number(value)
  if (!/^[0-9]+$/.test(value) || !Number.isInteger(page) || page < 2 || page > writingPageCount(getWritingPosts('en').length)) notFound()
  return page
}
export async function generateMetadata({ params }: Props) {
  const page = validPage((await params).page)
  return pageMetadata('en', writingPagePath(page), `Writing on Commerce, AI & Leadership — Page ${page}`, `Page ${page} of Sander Gansen’s essays on commerce, AI, leadership and experience. Browse the library or explore press, interviews and published opinions.`)
}
export default async function Page({ params }: Props) {
  return <WritingPage locale="en" page={validPage((await params).page)} />
}
