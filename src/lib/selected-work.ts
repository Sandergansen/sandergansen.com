import fs from 'node:fs'
import path from 'node:path'
import type { Locale } from '@/content/site'
import type { BilingualWorkStory, WorkStory } from '@/content/selected-work/types'
import { projectVisuals } from '@/content/project-visuals'

export const selectedWorkSlugs = ['perxify', 'raamatuhai', 'bananaconf', 'wof-labs', 'kiri', 'springrise', 'shipitwise', 'robotex'] as const

export function getWorkStory(locale: Locale, slug: string): WorkStory | null {
  if (!selectedWorkSlugs.some(value => value === slug)) return null
  const filename = path.join(process.cwd(), 'src/content/selected-work', `${slug}.json`)
  if (!fs.existsSync(filename)) return null
  const data = JSON.parse(fs.readFileSync(filename, 'utf8')) as BilingualWorkStory
  return data[locale]
}

export function getWorkStories(locale: Locale): WorkStory[] {
  return selectedWorkSlugs
    .map(slug => getWorkStory(locale, slug))
    .filter((story): story is WorkStory => story !== null)
    .sort((a, b) => (projectVisuals[b.slug]?.order ?? 0) - (projectVisuals[a.slug]?.order ?? 0))
}
