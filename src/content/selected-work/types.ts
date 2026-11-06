export type WorkSection = {
  id: 'goal' | 'build' | 'achievements' | 'lessons' | 'application'
  title: string
  paragraphs: string[]
  points?: string[]
}

export type WorkStory = {
  slug: string
  title: string
  summary: string
  role: string
  period: string
  opening: string[]
  achievements: { value: string; label: string; qualification: string }[]
  timeline: { date: string; title: string; description: string }[]
  sections: WorkSection[]
  reading: { href: string; title: string; why: string }[]
  sources: { href: string; label: string }[]
  evidenceNote: string
}

export type BilingualWorkStory = {
  en: WorkStory
  et: WorkStory
}
