import Link from 'next/link'
import { SiteShell, PageHero } from '@/components/site-shell'
import { pathFor, type Locale } from '@/content/site'
import { getResearchPost } from '@/lib/writing'
import { researchConsolidationFor } from '@/content/research-consolidations'

export async function ResearchConsolidationNotice({ locale, slug }: { locale: Locale; slug: string }) {
  const pair = researchConsolidationFor(slug)
  if (!pair) return null
  const target = await getResearchPost(locale, pair.to)
  const en = locale === 'en'
  return <SiteShell locale={locale} currentPath={`/research/${slug}`}>
    <PageHero eyebrow={en ? 'Research' : 'Uurimused'} title={en ? 'One article. The evidence together.' : 'Üks artikkel. Tõendusmaterjal koos.'} intro={en ? 'This research has been combined with a closely overlapping article. The consolidated version keeps the distinct evidence, sources and qualifications in one place.' : 'See uurimus on ühendatud lähedase sisuga artikliga. Ühendatud versioon koondab eristuva tõendusmaterjali, allikad ja täpsustused ühte kohta.'} />
    <section className="section section--tight"><div className="container"><h2>{target?.title ?? (en ? 'The consolidated article' : 'Ühendatud artikkel')}</h2><p>{en ? 'The original source records are preserved. This older URL no longer publishes a second copy of the article.' : 'Algsed allikakirjed on säilitatud. See varasem aadress ei avalda enam artikli teist koopiat.'}</p><Link className="button button--primary" href={pathFor(locale, `/research/${pair.to}`)}>{en ? 'Read the consolidated article' : 'Loe ühendatud artiklit'}</Link><p style={{ marginTop: '1.5rem' }}><Link className="text-link" href={pathFor(locale, '/research')}>{en ? 'All research' : 'Kõik uurimused'}</Link></p></div></section>
  </SiteShell>
}

export function ResearchListingNotice({ locale, destination }: { locale: Locale; destination: string }) {
  const en = locale === 'en'
  return <SiteShell locale={locale} currentPath="/research" alternatePath={pathFor(en ? 'et' : 'en', '/research/page/13')}>
    <PageHero eyebrow={en ? 'Research' : 'Uurimused'} title={en ? 'The library now has fewer pages.' : 'Kogus on nüüd vähem lehekülgi.'} intro={en ? 'Closely overlapping articles have been consolidated. Continue to the current final page or browse the full research library.' : 'Lähedase sisuga artiklid on ühendatud. Jätka kogu praegusel viimasel leheküljel või vaata kõiki uurimusi.'} />
    <section className="section section--tight"><div className="container"><Link className="button button--primary" href={pathFor(locale, destination)}>{en ? 'Continue to the final page' : 'Jätka viimasel leheküljel'}</Link><p style={{ marginTop: '1.5rem' }}><Link className="text-link" href={pathFor(locale, '/research')}>{en ? 'All research' : 'Kõik uurimused'}</Link></p></div></section>
  </SiteShell>
}
