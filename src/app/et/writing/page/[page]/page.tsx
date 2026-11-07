import { notFound } from 'next/navigation'
import { WritingPage } from '@/components/article-pages'
import { getWritingPosts } from '@/lib/writing'
import { pageMetadata } from '@/lib/metadata'
import { writingPageCount, writingPagePath } from '@/content/writing-pagination'
export const dynamicParams = false
type Props = { params: Promise<{ page: string }> }
export function generateStaticParams() {
  return Array.from({ length: writingPageCount(getWritingPosts('et').length) - 1 }, (_, i) => ({ page: String(i + 2) }))
}
function validPage(value: string) {
  const page = Number(value)
  if (!/^[0-9]+$/.test(value) || !Number.isInteger(page) || page < 2 || page > writingPageCount(getWritingPosts('et').length)) notFound()
  return page
}
export async function generateMetadata({ params }: Props) {
  const page = validPage((await params).page)
  return pageMetadata('et', writingPagePath(page), `Kirjutised kaubandusest, AI-st ja juhtimisest - ${page}`, `Sander Ganseni kirjutiste ${page}. leht: kaubandus, AI, juhtimine ja kogemused. Sirvi lugusid või vaata meediakajastusi, intervjuusid ja arvamuslugusid.`)
}
export default async function Page({ params }: Props) {
  return <WritingPage locale="et" page={validPage((await params).page)} />
}
