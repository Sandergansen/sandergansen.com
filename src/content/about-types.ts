export type AboutLink = { label: string; href: string }

export type AboutContent = {
  eyebrow: string
  title: string
  intro: string
  biographyEyebrow: string
  biographyTitle: string
  sections: { id: string; title: string; paragraphs: string[]; links?: AboutLink[] }[]
  highlights: { value: string; label: string; detail: string; href: string }[]
  competencies: { title: string; body: string }[]
  competenciesTitle: string
  competenciesIntro: string
  personalTitle: string
  personalParagraphs: string[]
  motto: string
  readingTitle: string
  readingIntro: string
  reading: { slug: string; reason: string }[]
  pressTitle: string
  pressIntro: string
  press: { title: string; url: string; publisher: string }[]
  closingTitle: string
  closingBody: string
}
