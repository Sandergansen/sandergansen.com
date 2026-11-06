import type { Metadata } from 'next'
import { SelectedWorkCase } from '@/components/selected-work-pages'
import { getWorkStory, selectedWorkSlugs } from '@/lib/selected-work'
import { pageMetadata } from '@/lib/metadata'

export const dynamicParams = false

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return selectedWorkSlugs.map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getWorkStory('en', slug)
  if (!project) return {}
  return pageMetadata('en', `/projects/${slug}`, project.title, project.summary)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  return <SelectedWorkCase locale="en" slug={slug} />
}
