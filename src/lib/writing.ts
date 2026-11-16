import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'
import type { Locale } from '@/content/site'
import priorSelections from '@/content/writing/prior-selections.json'
import priorResearchSelections from '@/content/research/prior-selections.json'
import { supersededResearchSlugs } from '@/content/research-consolidations'

export type TocItem = { id: string; title: string; level: number }
export type WritingPost = {
  slug: string; title: string; summary: string; date: string; dateLabel: string; readingTime: string;
  tags: string[]; translationSlug?: string; html?: string; toc?: TocItem[]; wordCount: number;
  image?: string; imageAlt?: string; sourceUrl?: string; sourceLabel?: string; historical: boolean;
  updatedOn?: string; imageWidth?: number; imageHeight?: number;
  author?: string;
  caseId?: string; researchLayer?: string; researchHorizon?: string;
  imageSourceUrl?: string; imageSourceLabel?: string; imageKind?: string; imageDarkBackground?: boolean;
  sourceRecordIds?: string[];
  references?: { label: string; url: string; title: string }[];
  gallery?: { src: string; alt: string; width: number; height: number }[];
  bodyLanguage: Locale; kind: 'essay' | 'research'; relatedSlugs: string[];
}
type AstNode = { type: string; value?: string; depth?: number; children?: AstNode[]; data?: { hProperties?: Record<string, string> } }
const root = path.join(process.cwd(), 'src', 'content')
const array = (value: unknown): string[] => Array.isArray(value) ? value.map(String).filter(Boolean) : typeof value === 'string' ? value.split(',').map(s => s.trim()).filter(Boolean) : []
function normalDate(value: unknown) { return value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? '2026-11-03').slice(0, 10) }
function locate(locale: Locale, slug: string, kind: 'writing' | 'research') {
  if (!/^[a-z0-9-]+$/.test(slug)) return undefined
  if (kind === 'research') {
    const edition = path.join(root, kind, 'editions', locale, `${slug}.md`)
    const englishEdition = path.join(root, kind, 'editions', 'en', `${slug}.md`)
    if (fs.existsSync(edition)) return { file: edition, language: locale }
    if (locale === 'et' && fs.existsSync(englishEdition)) return { file: englishEdition, language: 'en' as Locale }
  }
  const local = path.join(root, kind, locale, `${slug}.md`)
  const fallback = path.join(root, kind, 'en', `${slug}.md`)
  return fs.existsSync(local) ? { file: local, language: locale } : locale === 'et' && fs.existsSync(fallback) ? { file: fallback, language: 'en' as Locale } : undefined
}
function parse(file: string, locale: Locale, kind: 'writing' | 'research', language: Locale) {
  const { data, content } = matter(fs.readFileSync(file, 'utf8'))
  const date = normalDate(data.date)
  const words = content.replace(/[#*`>\[\]()]/g, '').split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(words / 200))
  const post: WritingPost = {
    slug: path.basename(file, '.md'), title: String(data.title), summary: String(data.summary ?? ''), date,
    dateLabel: new Intl.DateTimeFormat(locale === 'et' ? 'et-EE' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`)),
    readingTime: locale === 'en' ? `${minutes} min read` : `${minutes} min lugemist`, wordCount: words,
    tags: array(data.tags), translationSlug: data.translationSlug ? String(data.translationSlug) : undefined,
    image: data.image ? String(data.image) : undefined, imageAlt: data.imageAlt ? String(data.imageAlt) : '',
    sourceUrl: data.sourceUrl ? String(data.sourceUrl) : undefined, sourceLabel: data.sourceLabel ? String(data.sourceLabel) : undefined,
    historical: data.historical === true, bodyLanguage: data.bodyLanguage === 'en' || data.bodyLanguage === 'et' ? data.bodyLanguage : language,
    kind: kind === 'research' ? 'research' : 'essay', relatedSlugs: array(data.relatedSlugs),
    updatedOn: data.updatedOn ? normalDate(data.updatedOn) : undefined,
    author: data.author ? String(data.author) : undefined,
    imageWidth: typeof data.imageWidth === 'number' ? data.imageWidth : undefined,
    imageHeight: typeof data.imageHeight === 'number' ? data.imageHeight : undefined,
    gallery: Array.isArray(data.gallery) ? data.gallery : [],
    caseId: data.caseId ? String(data.caseId) : undefined,
    researchLayer: data.researchLayer ? String(data.researchLayer) : undefined,
    researchHorizon: data.researchHorizon ? String(data.researchHorizon) : undefined,
    imageSourceUrl: data.imageSourceUrl ? String(data.imageSourceUrl) : undefined,
    imageSourceLabel: data.imageSourceLabel ? String(data.imageSourceLabel) : undefined,
    imageKind: data.imageKind ? String(data.imageKind) : undefined,
    imageDarkBackground: data.imageDarkBackground === true,
    sourceRecordIds: kind === 'research' && data.consolidatedSourceIds ? array(data.consolidatedSourceIds) : undefined,
    references: kind === 'research' ? [...content.matchAll(/^\[([^\]]+)\]:\s*(\S+)(?:\s+"([^"]+)")?/gm)].map(match => ({ label: match[1], url: match[2], title: match[3] || match[2] })) : undefined,
  }
  return { post, source: content }
}
function list(locale: Locale, kind: 'writing' | 'research') {
  const localDir = path.join(root, kind, locale)
  const enDir = path.join(root, kind, 'en')
  const names = new Set<string>()
  if (fs.existsSync(enDir)) for (const name of fs.readdirSync(enDir)) if (name.endsWith('.md')) names.add(name)
  if (fs.existsSync(localDir)) for (const name of fs.readdirSync(localDir)) if (name.endsWith('.md')) names.add(name)
  return [...names].flatMap(name => {
    const located = locate(locale, name.slice(0, -3), kind)
    if (!located) return []
    // Do not duplicate the English slug for an article that already has a local translation.
    if (locale === 'et' && located.language === 'en') {
      const counterpart = parse(located.file, locale, kind, 'en').post.translationSlug
      if (counterpart && fs.existsSync(path.join(localDir, `${counterpart}.md`))) return []
    }
    return [parse(located.file, locale, kind, located.language).post]
  }).sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
}
function plain(node: AstNode): string { return node.value ?? node.children?.map(plain).join('') ?? '' }
export async function loadArticle(locale: Locale, slug: string, kind: 'writing' | 'research' = 'writing'): Promise<WritingPost | undefined> {
  const located = locate(locale, slug, kind)
  if (!located) return undefined
  const { post, source } = parse(located.file, locale, kind, located.language)
  const toc: TocItem[] = []
  const seen = new Map<string, number>()
  const headingPlugin = () => (tree: AstNode) => {
    const visit = (node: AstNode) => {
      if (node.type === 'heading' && (node.depth === 2 || node.depth === 3)) {
        const title = plain(node)
        const base = title.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-') || 'section'
        const count = seen.get(base) ?? 0; seen.set(base, count + 1)
        const id = count ? `${base}-${count + 1}` : base
        node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id } }
        toc.push({ id, title, level: node.depth })
      }
      node.children?.forEach(visit)
    }
    visit(tree)
  }
  const rendered = await remark().use(headingPlugin).use(html, { sanitize: false }).process(source)
  // Content is trusted, supplied Markdown only; never pass public user input to this build-time loader.
  let output = rendered.toString()
  if (post.sourceUrl?.startsWith('https://perxify.com/')) {
    output = output.replace(/href="(\/[^"\s]*)"/g, (match, href: string) => {
      if (href.startsWith('//')) return match
      const [destination, fragment] = href.split('#')
      const slug = destination.replace(/^\/blog\//, '').replace(/\/$/, '')
      if (destination.startsWith('/blog/') && fs.existsSync(path.join(root, 'writing', 'en', `${slug}.md`))) {
        return `href="${locale === 'et' ? '/et' : ''}/writing/${slug}/${fragment ? `#${fragment}` : ''}"`
      }
      return `href="https://perxify.com${href}"`
    })
  }
  return { ...post, html: output, toc }
}
// Non-writing home/project/research selections intentionally remain as they were.
export const getPosts = (locale: Locale): WritingPost[] => priorSelections[locale] as WritingPost[]
export const getWritingPosts = (locale: Locale) => list(locale, 'writing')
export const getPost = (locale: Locale, slug: string) => loadArticle(locale, slug)
// Frozen original Research selections are consumed by Home, OfferSignal and Writing.
export const getResearchPosts = (locale: Locale): WritingPost[] => priorResearchSelections[locale] as WritingPost[]
export const getEvidencePosts = (locale: Locale) => list(locale, 'research').filter(post => !supersededResearchSlugs.has(post.slug))
export const getResearchRouteSlugs = (locale: Locale) => list(locale, 'research').map(post => post.slug)
export const getResearchPost = (locale: Locale, slug: string) => loadArticle(locale, slug, 'research')
export function relatedPosts(locale: Locale, post: WritingPost, limit = 3) {
  const candidates = [...(post.kind === 'research' ? getPosts(locale) : getWritingPosts(locale)), ...(post.kind === 'research' ? getEvidencePosts(locale) : getResearchPosts(locale))].filter(p => p.slug !== post.slug)
  const score = (p: WritingPost) => post.relatedSlugs.includes(p.slug) ? 100 : p.tags.filter(tag => post.tags.includes(tag)).length
  return candidates.sort((a, b) => score(b) - score(a)).slice(0, limit)
}
