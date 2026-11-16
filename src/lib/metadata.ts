import type { Metadata } from 'next'
import { pathFor, siteUrl, type Locale } from '@/content/site'
import type { WritingPost } from '@/lib/writing'
import { researchConsolidationFor } from '@/content/research-consolidations'
function absoluteRoute(locale: Locale, path: string) { const route = pathFor(locale,path);return `${siteUrl}${route === '/' ? '/' : `${route}/`}` }
type LocalePathOptions = Partial<Record<Locale,string>>
export function pageMetadata(locale: Locale,path: string,title: string,description: string,alternatePaths?: LocalePathOptions): Metadata {
  const englishUrl=absoluteRoute('en',alternatePaths?.en??path);const estonianUrl=absoluteRoute('et',alternatePaths?.et??path);const canonical=absoluteRoute(locale,path)
  return { title,description,alternates:{canonical,languages:{'en-GB':englishUrl,'et-EE':estonianUrl,'x-default':englishUrl}},openGraph:{type:'website',url:canonical,title:`${title} - Sander Gansen`,description,locale:locale==='en'?'en_GB':'et_EE',alternateLocale:locale==='en'?['et_EE']:['en_GB'],siteName:'Sander Gansen',images:[{url:'/share-card.png',width:1200,height:630,alt:'Sander Gansen - Product, AI & Market Leadership'}]},twitter:{card:'summary_large_image',title:`${title} - Sander Gansen`,description,images:['/share-card.png']} }
}
export function articleMetadata(locale: Locale,base: string,post: WritingPost): Metadata {
  const consolidation = base === '/research' ? researchConsolidationFor(post.slug) : undefined
  if (consolidation) {
    const canonical = absoluteRoute('en', `/research/${consolidation.to}`)
    const notice = pageMetadata(locale, `${base}/${post.slug}`, locale === 'en' ? 'Research article consolidated' : 'Uurimusartikkel on ühendatud', locale === 'en' ? 'This research is now part of one consolidated article retaining its unique evidence and sources.' : 'See uurimus kuulub nüüd ühte ühendatud artiklisse, mis säilitab eristuva tõendusmaterjali ja allikad.')
    return { ...notice, alternates: { canonical }, robots: { index: false, follow: true }, openGraph: { ...notice.openGraph, url: canonical } }
  }
  const alternatePaths = post.translationSlug ? locale==='en'?{en:`${base}/${post.slug}`,et:`${base}/${post.translationSlug}`}:{en:`${base}/${post.translationSlug}`,et:`${base}/${post.slug}`} : undefined
  const metadata = pageMetadata(locale,`${base}/${post.slug}`,post.title,post.summary,alternatePaths)
  const author = post.author || 'Sander Gansen'
  if ((base === '/writing' || base === '/research') && !post.translationSlug && post.bodyLanguage === 'en') {
    const original = absoluteRoute('en', `${base}/${post.slug}`)
    metadata.alternates = { canonical: original, languages: { 'en-GB': original, 'x-default': original } }
    if (metadata.openGraph) metadata.openGraph.url = original
  }
  return { ...metadata,...((base === '/writing' || base === '/research') ? { authors: [{ name: author, ...(author === 'Sander Gansen' ? { url: `${siteUrl}/about/` } : {}) }] } : {}),openGraph:{...metadata.openGraph,type:'article',publishedTime:post.date,...(post.updatedOn ? { modifiedTime: post.updatedOn } : {}),authors:[author],tags:post.tags,locale:post.bodyLanguage==='en'?'en_GB':'et_EE',images:post.image?[{url:post.image,alt:post.imageAlt??post.title}]:[{url:'/share-card.png',width:1200,height:630}]},twitter:{...metadata.twitter,card:'summary_large_image',images:[post.image??'/share-card.png']} }
}
