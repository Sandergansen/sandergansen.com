import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteShell, PageHero, BookingLink, Close } from '@/components/site-shell'
import { SelectedWorkArt } from '@/components/selected-work-art'
import { SelectedWorkLogo } from '@/components/selected-work-logo'
import { getWorkStories, getWorkStory } from '@/lib/selected-work'
import { projectVisuals } from '@/content/project-visuals'
import { getProject } from '@/content/projects'
import { pathFor, siteUrl, type Locale } from '@/content/site'
import styles from './selected-work.module.css'

const localHref = (locale: Locale, href: string) => href.startsWith('/') ? pathFor(locale, href) : href
const robotexPhotos = ['/images/selected-work/robotex-1.webp', '/images/selected-work/robotex-2.webp', '/images/selected-work/robotex-3.webp']

function workMedia(slug: string, locale: Locale) {
  const en = locale === 'en'
  if (slug === 'robotex') return { alt: en ? 'A Robotex event' : 'Robotexi sündmus', caption: en ? 'Bringing robotics, business and education together at Robotex.' : 'Robotex tõi kokku robootika, ettevõtluse ja hariduse.' }
  if (slug === 'perxify') return { alt: en ? 'The Perxify team' : 'Perxify tiim', caption: en ? 'Our Perxify team.' : 'Meie Perxify tiim.' }
  if (slug === 'raamatuhai') return { alt: en ? 'The BooksShark marketplace before its closure' : 'BooksSharki turuplats enne sulgemist', caption: en ? 'BooksShark before we closed the marketplace in October 2026.' : 'BooksShark enne turuplatsi sulgemist 2026. aasta oktoobris.' }
  return { alt: projectVisuals[slug]?.alt ?? '', caption: '' }
}

const workSector = (slug: string, locale: Locale) => slug === 'springrise'
  ? locale === 'en' ? 'Interim CMO & team leadership' : 'Ajutine turundusjuhtimine ja tiimide juhtimine'
  : projectVisuals[slug]?.sector[locale]

export function SelectedWorkCards({ locale, limit, headingLevel = 'h2' }: { locale: Locale; limit?: number; headingLevel?: 'h2' | 'h3' }) {
  const en = locale === 'en'
  const stories = getWorkStories(locale).slice(0, limit)
  const Heading = headingLevel
  return <div className={styles.overview}>
      {stories.map((story, index) => {
        const visual = projectVisuals[story.slug]
        const image = story.slug === 'robotex' ? robotexPhotos[0] : visual?.image
        return <Link className={styles.overviewCard} key={story.slug} href={pathFor(locale, `/projects/${story.slug}`)}>
          <div className={`work-card--${visual?.theme ?? 'wine'} ${styles.overviewArt}`}>{image ? <img src={image} alt={workMedia(story.slug, locale).alt} width={1100} height={700} loading="lazy" /> : <SelectedWorkArt slug={story.slug} title={story.title} index={index} locale={locale} />}</div>
          <div className={styles.overviewCopy}><SelectedWorkLogo slug={story.slug} locale={locale} compact /><p className="meta">{workSector(story.slug, locale)} · {story.period}</p><Heading>{story.title}</Heading><p>{story.summary}</p><p className={styles.role}>{story.role}</p><span className="text-link">{en ? 'Inside the project' : 'Projekti sisse'}</span></div>
        </Link>
      })}
    </div>
}

export function SelectedWorkOverview({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  return <SiteShell locale={locale} currentPath="/projects">
    <PageHero eyebrow={en ? 'Selected work' : 'Valitud töö'} title={en ? 'Projects I have helped build' : 'Projektid, mille ehitamisse olen panustanud'} intro={en ? 'I have built products, led teams and brought people together around robotics, logistics and new technologies. Some projects grew, others changed direction or came to an end. Here I share the work I did, the decisions we made and the experience I gained along the way.' : 'Olen ehitanud tooteid, juhtinud tiime ning toonud inimesi kokku robootika, logistika ja uute tehnoloogiate ümber. Mõni projekt kasvas, teised muutsid suunda või lõppesid. Siin kirjutan oma tööst, meie otsustest ja kogemusest, mille nende aastatega sain.'} />
    <section className="section section--tight"><div className="container"><SelectedWorkCards locale={locale} /></div></section><Close locale={locale} />
  </SiteShell>
}

export function SelectedWorkCase({ locale, slug }: { locale: Locale; slug: string }) {
  const story = getWorkStory(locale, slug)
  if (!story) notFound()
  const en = locale === 'en'
  const visual = projectVisuals[slug]
  const image = slug === 'robotex' ? robotexPhotos[0] : visual?.image
  const url = `${siteUrl}${pathFor(locale, `/projects/${slug}`)}/`
  const schema = {
    '@context': 'https://schema.org', '@type': 'Article', headline: story.title,
    description: story.summary, author: { '@type': 'Person', name: 'Sander Gansen', url: siteUrl },
    about: { '@type': 'Organization', name: getProject('en', slug)?.title ?? story.title },
    inLanguage: locale, mainEntityOfPage: url, dateModified: '2026-11-06',
    ...(image ? { image: `${siteUrl}${image}` } : {}),
    ...(story.sources.length ? { citation: story.sources.map(source => source.href.startsWith('/') ? `${siteUrl}${source.href}` : source.href) } : {}),
  }
  return <SiteShell locale={locale} currentPath={`/projects/${slug}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <header className={`project-header container ${styles.header}`}><Link className="back-link" href={pathFor(locale, '/projects')}>← {en ? 'All selected work' : 'Kogu valitud töö'}</Link><SelectedWorkLogo slug={slug} locale={locale} /><p className="eyebrow">{workSector(slug, locale)} / {story.period}</p><h1>{story.title}</h1><p className="project-summary">{story.summary}</p><div className="project-facts"><div><span>{en ? 'My role' : 'Minu roll'}</span><strong>{story.role}</strong></div><div><span>{en ? 'Period' : 'Periood'}</span><strong>{story.period}</strong></div></div></header>
    {image ? <figure className={`container ${styles.cover}`}><img src={image} alt={workMedia(slug, locale).alt} width={1400} height={900} /><figcaption>{workMedia(slug, locale).caption}</figcaption></figure> : null}
    <div className={`container ${styles.layout}`}>
      <aside className={styles.sidebar}><nav aria-label={en ? 'Inside this selected work' : 'Selle valitud töö sisukord'}><p className="eyebrow">{en ? 'Inside the project' : 'Projekti sees'}</p>{story.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}{story.reading.length ? <a href="#reading">{en ? 'The longer story' : 'Pikem lugu'}</a> : null}</nav><div className={styles.sidebarCta}><p>{en ? 'A related challenge in your business?' : 'Sarnane küsimus sinu ettevõttes?'}</p><BookingLink locale={locale} className="text-link" label={en ? 'Let’s talk' : 'Räägime'} /></div></aside>
      <article className={styles.story}>
        <div className={`prose ${styles.opening}`}>{story.opening.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
        {story.achievements.length ? <div className={styles.achievements} aria-label={en ? 'Project achievements with context' : 'Projekti saavutused koos kontekstiga'}>{story.achievements.map((item, index) => <div key={index}><strong>{item.value}</strong><h2>{item.label}</h2><p>{item.qualification}</p></div>)}</div> : null}
        {story.timeline.length ? <section className={styles.timeline} aria-label={en ? 'Project timeline' : 'Projekti ajajoon'}><p className="eyebrow">{en ? 'How the work developed' : 'Kuidas töö kujunes'}</p><ol>{story.timeline.map((item, index) => <li key={index}><span>{item.date}</span><div><h2>{item.title}</h2><p>{item.description}</p></div></li>)}</ol></section> : null}
        {story.sections.map(section => <section className={styles.section} key={section.id} aria-labelledby={section.id}><h2 id={section.id}>{section.title}</h2><div className="prose">{section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}{section.points?.length ? <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul> : null}</div></section>)}
        {slug === 'robotex' ? <div className={styles.gallery}>{robotexPhotos.slice(1).map(src => <figure key={src}><img src={src} alt={en ? 'A Robotex event' : 'Robotexi sündmus'} width={1100} height={750} loading="lazy" /><figcaption>{en ? 'People, ideas and robotics at Robotex.' : 'Inimesed, ideed ja robootika Robotexil.'}</figcaption></figure>)}</div> : null}
        {story.sources.length ? <section className={styles.sources} aria-label={en ? 'More about this project' : 'Veel sellest projektist'}><p className="eyebrow">{en ? 'More from the journey' : 'Veel sellelt teekonnalt'}</p><ul>{story.sources.map(source => <li key={source.href}><a href={localHref(locale, source.href)} target={source.href.startsWith('/') ? undefined : '_blank'} rel={source.href.startsWith('/') ? undefined : 'noreferrer'}>{source.label}</a></li>)}</ul></section> : null}
      </article>
    </div>
    {story.reading.length ? <section className="section section--beige" aria-labelledby="reading"><div className="container"><p className="eyebrow">{en ? 'From inside the work' : 'Töö seest'}</p><h2 id="reading">{en ? 'The longer story.' : 'Pikem lugu.'}</h2><div className={styles.reading}>{story.reading.map(item => <Link key={item.href} className="related-card" href={localHref(locale, item.href)}><h3>{item.title}</h3><p>{item.why}</p><span className="text-link">{en ? 'Read the article' : 'Loe artiklit'}</span></Link>)}</div></div></section> : null}
    <Close locale={locale} />
  </SiteShell>
}
