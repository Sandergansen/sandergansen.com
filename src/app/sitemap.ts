import type {MetadataRoute} from 'next'
import {projectsByLocale} from '@/content/projects'
import {servicesByLocale} from '@/content/services'
import {getWritingPosts,getEvidencePosts,type WritingPost} from '@/lib/writing'
import {pathFor,siteUrl,type Locale} from '@/content/site'
import {writingPageCount,writingPagePath} from '@/content/writing-pagination'
import {researchPageCount,researchPagePath} from '@/content/research-pagination'
export const dynamic='force-static'
// Match articleMetadata: English-content wrappers without a translation canonicalise to English.
// Keep the wrapper routes available to readers, but submit only their canonical originals.
function isCanonicalArticle(locale:Locale,post:WritingPost) {
 return locale==='en' || Boolean(post.translationSlug) || post.bodyLanguage!=='en'
}
export default function sitemap():MetadataRoute.Sitemap {
 const url=(locale:Locale,path:string)=>{const route=pathFor(locale,path);return siteUrl+(route==='/'?'/':route+'/')}
 // Genuine copy revisions, including contact presentation on /book, /privacy and /terms.
 // A shared footer change does not revise original Writing or Research metadata.
 const revisionDate=new Date('2026-11-06')
 const revised=new Set(['/','/about','/services','/offersignal','/projects','/workshops','/faq','/privacy','/terms','/book'])
 const revisedProjects=new Set(['perxify','raamatuhai','bananaconf','wof-labs','kiri','springrise','shipitwise','robotex'])
 return (['en','et']as Locale[]).flatMap(locale=>[
  ...['/','/about','/services','/offersignal','/projects','/writing','/research','/workshops','/subscribe','/social-notes','/faq','/privacy','/terms','/book'].map(path=>({url:url(locale,path),...(revised.has(path)?{lastModified:revisionDate}:{ }),changeFrequency:'monthly' as const,priority:path==='/'?1:.8})),
  ...projectsByLocale[locale].map(project=>({url:url(locale,`/projects/${project.slug}`),...(revisedProjects.has(project.slug)?{lastModified:revisionDate}:{ }),changeFrequency:'yearly' as const,priority:.7})),
  ...servicesByLocale[locale].map(service=>({url:url(locale,`/services/${service.slug}`),lastModified:revisionDate,changeFrequency:'monthly' as const,priority:.9})),
  {url:url(locale,'/writing/press'),lastModified:new Date('2026-11-05'),changeFrequency:'monthly' as const,priority:.65},
  ...Array.from({length:writingPageCount(getWritingPosts(locale).length)-1},(_,i)=>({url:url(locale,writingPagePath(i+2)),changeFrequency:'monthly' as const,priority:.5})),
  ...getWritingPosts(locale).filter(post=>isCanonicalArticle(locale,post)).map(post=>({url:url(locale,`/writing/${post.slug}`),...(post.updatedOn?{lastModified:new Date(post.updatedOn)}:{}),changeFrequency:'yearly' as const,priority:.65})),
  ...getEvidencePosts(locale).filter(post=>isCanonicalArticle(locale,post)).map(post=>({url:url(locale,`/research/${post.slug}`),lastModified:new Date(post.date),changeFrequency:'monthly' as const,priority:.8})),
  ...Array.from({length:researchPageCount(getEvidencePosts(locale).length)-1},(_,i)=>({url:url(locale,researchPagePath(i+2)),changeFrequency:'monthly' as const,priority:.5})),
 ])
}
