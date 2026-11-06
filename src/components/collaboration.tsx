import Link from 'next/link'
import { collaborationCopy, speakingTopics, speakingVenues } from '@/content/collaboration'
import { emailAddress, pathFor, type Locale } from '@/content/site'
import styles from './collaboration.module.css'

export function Collaboration({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const c = collaborationCopy[locale]
  if (compact) return <section className="section section--beige"><div className="container"><p className="eyebrow">{c.eyebrow}</p><h2>{c.title}</h2><p className={styles.intro}>{c.compactBody}</p><Link className="text-link" href={pathFor(locale, '/services#other-collaboration')}>{c.compactLink}</Link></div></section>
  return <section className="section section--beige" id="other-collaboration" aria-labelledby="collaboration-title">
    <div className="container">
      <div className="section-heading"><p className="eyebrow">{c.eyebrow}</p><h2 id="collaboration-title">{c.title}</h2><p>{c.intro}</p></div>
      <div className={styles.areas}>{c.areas.map(area => <article className={styles.area} key={area.title}><h3>{area.title}</h3><p>{area.body}</p><Link className="text-link" href={pathFor(locale, area.href)}>{area.link}</Link></article>)}</div>
      <div className={styles.speaking}><h3>{c.speakingTitle}</h3><p>{c.speakingIntro}</p><ul className={styles.venues}>{speakingVenues.map(venue => <li key={venue}>{venue}</li>)}</ul><details><summary>{c.topicsTitle}</summary><ul>{speakingTopics.map(topic => <li key={topic} lang="en">{topic}</li>)}</ul></details></div>
      <p className="fine-print">{c.note}</p><a className="button button--primary" href={`mailto:${emailAddress}?subject=${encodeURIComponent(locale === 'en' ? 'A collaboration idea' : 'Koostööidee')}`}>{c.cta}</a>
    </div>
  </section>
}
