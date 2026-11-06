import Link from 'next/link'
import { BookingLink, PageHero, SiteShell } from '@/components/site-shell'
import { pathFor, type Locale } from '@/content/site'
import { pressItems, pressOverviewModified, pressYears, type PressItem } from '@/content/press'
import styles from './press-writing.module.css'

const copy = {
  en: {
    eyebrow: 'Writing / press & conversations',
    title: 'In the media.',
    intro: 'Opinion pieces, interviews and reporting published by other outlets. A separate trail through the media, alongside the essays on this site.',
    distinction: 'Writing by Sander, alongside interviews and reporting about his work. Read each piece with its original publisher.',
    count: 'media links',
    years: 'Browse by year',
    sourceNote: 'Links open the original publisher. Access is subject to each publication’s terms.',
    read: 'Read at publisher',
    author: 'By Sander Gansen',
    back: 'Essays on this site',
    social: 'Social notes',
    conversation: 'Continue the conversation.',
    conversationBody: 'Have a question raised by one of these pieces? Bring it to a conversation about the work ahead.',
    book: 'Book a conversation',
    teaserEyebrow: 'Beyond this site',
    teaserTitle: 'Press, interviews & published opinions.',
    teaserBody: 'Explore the media list: original headlines, source dates and links to the publishers. Writing by Sander and reporting about him are kept distinct from the essays here.',
    teaserLink: 'Explore the press overview',
  },
  et: {
    eyebrow: 'Kirjutised / meedia ja vestlused',
    title: 'Meedias.',
    intro: 'Teistes väljaannetes ilmunud arvamuslood, intervjuud ja kajastused. Eraldi vaade meedias ilmunud lugudele selle lehe esseede kõrval.',
    distinction: 'Sanderi arvamuslood ning intervjuud ja kajastused tema tööst. Loe iga lugu algse väljaande lehel.',
    count: 'meedialinki',
    years: 'Sirvi aastate kaupa',
    sourceNote: 'Lingid avavad algse väljaande. Lugemisel kehtivad väljaande tingimused.',
    read: 'Loe väljaande lehel',
    author: 'Autor: Sander Gansen',
    back: 'Selle lehe esseed',
    social: 'Sotsiaalmärkmed',
    conversation: 'Jätkame vestlust.',
    conversationBody: 'Kas mõni lugu tekitas küsimuse? Võta see kaasa vestlusele ees seisvast tööst.',
    book: 'Broneeri vestlus',
    teaserEyebrow: 'Väljaspool seda lehte',
    teaserTitle: 'Meedia, intervjuud ja arvamuslood.',
    teaserBody: 'Vaata meedianimekirja: algsed pealkirjad, antud kuupäevad ja lingid väljaannetele. Sanderi kirjutatud lood ja temast kirjutatud kajastused on selle lehe esseedest eraldi.',
    teaserLink: 'Vaata meediaülevaadet',
  },
} as const

function PressEntry({ item, locale }: { item: PressItem; locale: Locale }) {
  const c = copy[locale]
  return (
    <li className={styles.entry}>
      <div className={styles.entryMeta}>
        <span className={styles.publisher}>{item.publisher}</span>
        <span className={styles.domain}>{item.domain}</span>
        <time dateTime={item.dateISO}>{item.date}</time>
        {item.author ? <span className={styles.author}>{c.author}</span> : null}
      </div>
      <a className={styles.articleLink} href={item.url} target="_blank" rel="noreferrer noopener">
        <h3>{item.title}</h3>
        <span className={styles.read}>{c.read} <span aria-hidden="true"></span></span>
      </a>
    </li>
  )
}

/** Import this section into either locale's writing landing page. */
export function PressWritingTeaser({ locale }: { locale: Locale }) {
  const c = copy[locale]
  return (
    <section className={`section section--beige ${styles.teaser}`} aria-labelledby="press-teaser-title">
      <div className={`container ${styles.teaserInner}`}>
        <div>
          <p className="eyebrow">{c.teaserEyebrow} / {pressItems.length} {c.count}</p>
          <h2 id="press-teaser-title">{c.teaserTitle}</h2>
          <p className={styles.teaserBody}>{c.teaserBody}</p>
          <Link className="text-link" href={pathFor(locale, '/writing/press')}>{c.teaserLink} <span aria-hidden="true"></span></Link>
        </div>
        <div className={styles.teaserLatest}>
          {pressItems.slice(0, 2).map(item => (
            <div key={item.url}>
              <p className={styles.latestMeta}>{item.publisher} · <time dateTime={item.dateISO}>{item.date}</time></p>
              <a href={item.url} target="_blank" rel="noreferrer noopener">{item.title} <span aria-hidden="true"></span></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PressWritingPage({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: c.title,
    description: c.intro,
    inLanguage: locale,
    dateModified: pressOverviewModified,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: pressItems.length,
      itemListElement: pressItems.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.title,
        url: item.url,
      })),
    },
  }
  return (
    <SiteShell locale={locale} currentPath="/writing/press">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro}>
        <div className="hero-actions">
          <Link className="text-link" href={pathFor(locale, '/writing')}>{c.back} <span aria-hidden="true"></span></Link>
          <Link className="text-link" href={pathFor(locale, '/social-notes')}>{c.social} <span aria-hidden="true"></span></Link>
        </div>
      </PageHero>
      <section className={`section section--tight ${styles.overview}`}>
        <div className={`container ${styles.layout}`}>
          <aside className={styles.sidebar}>
            <p className="eyebrow">{pressItems.length} {c.count} / 2013–2026</p>
            <p className={styles.distinction}>{c.distinction}</p>
            <nav className={styles.yearNav} aria-label={c.years}>
              {pressYears.map(year => <a key={year} href={`#press-${year}`}>{year}</a>)}
            </nav>
            <p className={styles.sourceNote}>{c.sourceNote}</p>
          </aside>
          <div className={styles.archive}>
            {pressYears.map(year => (
              <section className={styles.yearSection} key={year} aria-labelledby={`press-${year}`}>
                <h2 className={styles.yearHeading} id={`press-${year}`}>{year}</h2>
                <ul className={styles.entries}>
                  {pressItems.filter(item => item.dateISO.startsWith(year)).map(item => <PressEntry key={item.url} item={item} locale={locale} />)}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--beige">
        <div className={`container ${styles.closing}`}>
          <div><h2>{c.conversation}</h2><p>{c.conversationBody}</p></div>
          <BookingLink locale={locale} label={c.book} />
        </div>
      </section>
    </SiteShell>
  )
}
