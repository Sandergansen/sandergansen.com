import Link from 'next/link'
import { SiteShell, PageHero } from '@/components/site-shell'
import { NewsletterBlock } from '@/components/lead-paths'
import { ResearchLibrary } from '@/components/research-library'
import { getEvidencePosts } from '@/lib/writing'
import { pathFor, type Locale } from '@/content/site'
import { researchPagePath, researchPageCount } from '@/content/research-pagination'
import styles from './research.module.css'

export function ResearchIndex({ locale, page = 1 }: { locale: Locale; page?: number }) {
  const en = locale === 'en'
  const posts = getEvidencePosts(locale)
  const items = posts.map(({ slug, title, summary, dateLabel, tags, readingTime, image, imageAlt, imageDarkBackground, caseId, bodyLanguage }) => ({
    slug, title, summary, dateLabel, tags, readingTime, image, imageAlt, imageDarkBackground, caseId, bodyLanguage,
  }))
  return <SiteShell locale={locale} currentPath="/research" alternatePath={pathFor(en ? 'et' : 'en', researchPagePath(page))}>
    <PageHero eyebrow={en ? 'Research' : 'Uurimused'} title={en ? 'Go beyond the AI headline.' : 'Mine AI pealkirjast sügavamale.'} intro={en ? 'Agentic commerce, industrial AI and the work between a promising demonstration and a governed business decision. Company cases, deployments, benchmarks and practical implications - with sources, not borrowed promises.' : 'Agentkaubandus, tööstuslik AI ja töö paljulubava demo ning juhitud äriotsuse vahel. Ettevõtete juhtumid, rakendused, võrdlustestid ja praktilised järeldused - allikatega, mitte laenatud lubadustega.'} />
    <section className="section section--tight"><div className="container"><ResearchLibrary locale={locale} page={page} items={items} /></div></section>
    <section className="section section--beige"><div className="container library-follow"><div><p className="eyebrow">{en ? 'From evidence to work' : 'Tõenditest tööni'}</p><h2>{en ? 'Bring a real business question.' : 'Too kaasa päris äriküsimus.'}</h2></div><div><p>{en ? 'OfferSignal connects product facts, discovery and governed enquiry work for established manufacturers and B2B/B2B2C businesses. A focused workshop can help your team choose what to test - and what not to automate.' : 'OfferSignal seob tootefaktid, leitavuse ja juhitud päringutöö tegutsevates tootmis-, B2B- ja B2B2C ettevõtetes. Fookustatud töötuba aitab valida, mida katsetada ja mida mitte automatiseerida.'}</p><Link className="text-link" href={pathFor(locale, '/offersignal')}>OfferSignal</Link><Link className="text-link" href={pathFor(locale, '/services/business-ai-workshop')}>{en ? 'Business & AI Workshop' : 'Äri- ja AI töötuba'}</Link></div></div></section>
    <div className="container section"><NewsletterBlock locale={locale} /></div>
  </SiteShell>
}
