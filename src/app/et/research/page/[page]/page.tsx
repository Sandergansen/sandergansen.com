import { notFound } from 'next/navigation'
import { ResearchIndex } from '@/components/research-index'
import { ResearchListingNotice } from '@/components/research-notice'
import { getEvidencePosts } from '@/lib/writing'
import { pageMetadata } from '@/lib/metadata'
import { researchPageCount, researchPagePath } from '@/content/research-pagination'
import { siteUrl } from '@/content/site'
export const dynamicParams = false

type Props = { params: Promise<{ page: string }> }
const pageCount = () => researchPageCount(getEvidencePosts('et').length)
export function generateStaticParams() {
  return Array.from({ length: Math.max(pageCount(), 13) - 1 }, (_, index) => ({ page: String(index + 2) }))
}
function validPage(value: string) {
  const page = Number(value)
  if (!/^[0-9]+$/.test(value) || !Number.isInteger(page) || page < 2 || page > Math.max(pageCount(), 13)) notFound()
  return page
}
export async function generateMetadata({ params }: Props) {
  const page = validPage((await params).page)
  const metadata = pageMetadata('et', researchPagePath(page), `Uurimused - ${page}. leht`, `Ühe allikaviidetega uurimuskogu ${page}. leht: tõendusmaterjal, piirangud ja praktilised järeldused ettevõtetele.`)
  if (page > pageCount()) return { ...metadata, alternates: { canonical: `${siteUrl}/et${researchPagePath(pageCount())}/` }, robots: { index: false, follow: true } }
  return metadata
}
export default async function Page({ params }: Props) {
  const page = validPage((await params).page)
  return page > pageCount() ? <ResearchListingNotice locale="et" destination={researchPagePath(pageCount())} /> : <ResearchIndex locale="et" page={page} />
}
