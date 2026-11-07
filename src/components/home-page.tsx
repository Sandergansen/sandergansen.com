import Link from 'next/link'
import { SiteShell, BookingLink, Close } from '@/components/site-shell'
import { NewsletterBlock, UpcomingWorkshops } from '@/components/lead-paths'
import { SiteStructuredData } from '@/components/structured-data'
import { Collaboration } from '@/components/collaboration'
import { SelectedWorkCards } from '@/components/selected-work-pages'
import { HomeSignal } from '@/components/home-signal'
import { content, pathFor, type Locale } from '@/content/site'
import { servicesByLocale } from '@/content/services'
import { getWritingPosts, getEvidencePosts } from '@/lib/writing'
import { getWorkStory } from '@/lib/selected-work'
import styles from './home-polish.module.css'

export function HomePage({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  const c = content[locale].home
  const services = servicesByLocale[locale].slice(0, 3)
  const posts = getWritingPosts(locale).slice(0, 3)
  const evidenceCount = getEvidencePosts(locale).length
  const springrise = getWorkStory(locale, 'springrise')

  return <SiteShell locale={locale} currentPath="/">
    <SiteStructuredData />
    <section className="home-hero">
      <div className="container home-hero-grid">
        <div className="home-hero-copy">
          <p className="eyebrow">{c.eyebrow}</p>
          <h1>{en ? <>One priority.<br /><em>Real ownership.</em></> : <>Üks prioriteet.<br /><em>Päris vastutus.</em></>}</h1>
          <p className="hero-intro">{c.intro}</p>
          <div className={`hero-actions ${styles.heroActions}`}>
            <BookingLink locale={locale} label={c.primaryCta} />
            <Link className="button button--ghost" href={pathFor(locale, '/services')}>{c.secondaryCta}</Link>
          </div>
          <p className={`hero-caption ${styles.heroAudience}`}>{en ? 'For executives of established businesses' : 'Tegutsevate ettevõtete juhtidele'}</p>
          <p className={styles.heroAbout}><Link href={pathFor(locale, '/about')}>{en ? 'About me and my experience' : 'Minust ja minu kogemusest'}</Link></p>
        </div>
        <div className="hero-portrait">
          <img src="/images/sander-gansen.webp" alt="Sander Gansen" width={400} height={400} fetchPriority="high" />
          <div className="portrait-caption"><strong>Sander Gansen</strong><span>{en ? 'Founder. Operator. Hands-on partner.' : 'Asutaja. Ehitaja. Praktiline partner.'}</span></div>
          <span className="portrait-index" aria-hidden="true">SG / 01</span>
        </div>
      </div>
    </section>
    <section className="trust-band"><div className="container"><p>{en ? 'Built across technology and business' : 'Kogemus tehnoloogia ja äri kokkupuutekohas'}</p><span>Robotex</span><span>Springrise</span><span>Shipitwise</span><span>Perxify</span></div></section>
    <section className="section" id="engagements" aria-labelledby="home-engagements-title">
      <div className="container">
        <div className="section-heading split">
          <div><p className="eyebrow">{en ? 'Three ways to work together' : 'Kolm koostööviisi'}</p><h2 id="home-engagements-title">{en ? <>Your team knows the business.<br /><em>I take my part.</em></> : <>Sinu tiim tunneb äri.<br /><em>Mina võtan oma osa.</em></>}</h2></div>
          <p>{en ? 'A different level of involvement for a different need. These are standalone engagements - not a funnel you have to work through.' : 'Erinev vajadus nõuab erinevat panust. Need on iseseisvad koostöövormid, mitte kohustuslik järjestikune müügiteekond.'}</p>
        </div>
        <div className="service-grid">{services.map((service, index) => <Link className="service-card" href={pathFor(locale, `/services/${service.slug}`)} key={service.slug}>
          <span className="index">0{index + 1}</span><p className="eyebrow">{service.kicker}</p><h3>{service.shortTitle}</h3><p>{service.summary}</p>
          <div className="service-card-bottom"><strong>{service.price}</strong><span>{service.time}</span><span className="text-link">{en ? 'Explore the engagement' : 'Vaata koostööd'}</span></div>
        </Link>)}</div>
      </div>
    </section>
    <Collaboration locale={locale} compact />
    <HomeSignal locale={locale} />
    <section className="section" id="selected-work" aria-labelledby="home-work-title">
      <div className="container">
        <div className="section-heading split">
          <div><p className="eyebrow">{en ? 'Selected work / newest first' : 'Valitud töö / uuemad eespool'}</p><h2 id="home-work-title">{en ? 'Experience, not just a point of view.' : 'Kogemus, mitte ainult arvamus.'}</h2></div>
          <Link className="text-link" href={pathFor(locale, '/projects')}>{en ? 'Explore all work' : 'Vaata kogu tööd'}</Link>
        </div>
        {springrise ? <p className={styles.workContext}>{springrise.summary} <Link href={pathFor(locale, '/projects/springrise')}>{en ? 'Inside Springrise' : 'Springrise’i lugu'}</Link></p> : null}
        <SelectedWorkCards locale={locale} limit={4} headingLevel="h3" />
      </div>
    </section>
    <section className="section section--beige" id="latest-writing" aria-labelledby="home-writing-title">
      <div className="container">
        <div className="section-heading split">
          <div><p className="eyebrow">{en ? 'Latest writing & research' : 'Uusimad kirjutised ja uurimused'}</p><h2 id="home-writing-title">{en ? <>Go beyond <em>the headline.</em></> : <>Mine pealkirjast <em>sügavamale.</em></>}</h2></div>
          <Link className="text-link" href={pathFor(locale, '/writing')}>{en ? 'The writing library' : 'Kirjutiste kogu'}</Link>
        </div>
        <div className="related-grid">{posts.map(post => <Link className={`related-card ${styles.readingCard}`} key={post.slug} href={pathFor(locale, `/writing/${post.slug}`)}>
          {post.image ? <img className={styles.readingImage} src={post.image} alt={post.imageAlt || post.title} width={post.imageWidth || 1000} height={post.imageHeight || 600} loading="lazy" /> : null}
          <p className="meta"><time dateTime={post.date}>{post.dateLabel}</time> · {post.readingTime}</p><h3>{post.title}</h3><p>{post.summary}</p>
          <span className="text-link">{en ? 'Read the story' : 'Loe lugu'}</span>
        </Link>)}</div>
        <nav className={styles.readingLinks} aria-label={en ? 'More writing and evidence' : 'Veel kirjutisi ja tõendeid'}>
          <Link href={pathFor(locale, '/research')}>{en ? `Explore ${evidenceCount} research articles` : `Vaata ${evidenceCount} uurimusartiklit`}</Link>
          <Link href={pathFor(locale, '/writing/press')}>{en ? 'Press, interviews & published opinions' : 'Meediakajastused, intervjuud ja avaldatud arvamused'}</Link>
        </nav>
      </div>
    </section>
    <section className="section" id="workshops" aria-labelledby="home-workshops-title">
      <div className="container">
        <div className="section-heading split"><div><p className="eyebrow">{en ? 'In the room' : 'Koos ruumis'}</p><h2 id="home-workshops-title">{en ? 'Work through it together.' : 'Töötame küsimuse koos läbi.'}</h2></div><Link className="text-link" href={pathFor(locale, '/workshops')}>{en ? 'Workshops & future dates' : 'Töötoad ja tulevased kuupäevad'}</Link></div>
        <UpcomingWorkshops locale={locale} />
      </div>
    </section>
    <div className="container"><NewsletterBlock locale={locale} /></div>
    <Close locale={locale} />
  </SiteShell>
}
