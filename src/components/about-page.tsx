import fs from 'node:fs'
import path from 'node:path'
import Link from 'next/link'
import { SiteShell, BookingLink } from '@/components/site-shell'
import { pathFor, socialLinks, type Locale } from '@/content/site'
import type { AboutContent } from '@/content/about-types'
import { getWritingPosts } from '@/lib/writing'
import styles from './about.module.css'

function aboutContent(locale: Locale): AboutContent {
  const data = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/content/about.json'), 'utf8')) as Record<Locale, AboutContent>
  return data[locale]
}

function AboutStructuredData({ content, locale }: { content: AboutContent; locale: Locale }) {
  const url = `https://sandergansen.com${pathFor(locale, '/about')}/`
  const personId = 'https://sandergansen.com/#person'
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: 'Sander Gansen',
        url: 'https://sandergansen.com/',
        image: 'https://sandergansen.com/images/sander-gansen.webp',
        description: content.intro,
        knowsAbout: content.competencies.map((item) => item.title),
        knowsLanguage: ['English', 'Estonian'],
        sameAs: socialLinks.map((item) => item.href),
      },
      {
        '@type': 'AboutPage',
        '@id': `${url}#page`,
        url,
        name: locale === 'en' ? 'About Sander Gansen' : 'Sander Gansenist',
        description: content.intro,
        inLanguage: locale,
        mainEntity: { '@id': personId },
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

export function AboutPage({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  const c = aboutContent(locale)
  const posts = getWritingPosts(locale)
  const steps = en
    ? [
        {
          title: 'Agree the responsibility',
          body: 'We agree the goal, authority, time and people available, whether I am taking on a focused assignment, a function or overall business leadership. I build on what your team already knows.',
        },
        {
          title: 'Work with the team',
          body: 'I do the research, analysis, writing and practical work we have agreed, and take the decisions within my responsibility. I work alongside the people delivering it so we can put the findings to use.',
        },
        {
          title: 'Prepare the handover',
          body: 'I leave completed materials, decisions, outstanding tasks, named owners and instructions for upkeep. Interim work includes regular working routines and monthly checkpoints.',
        },
      ]
    : [
        {
          title: 'Lepime vastutuse kokku',
          body: 'Lepime kokku eesmärgi, volitused, aja ja olemasolevad inimesed, olgu tööks üks ülesanne, valdkonna juhtimine või ettevõtte üldine ärisuund. Toetun sellele, mida teie meeskond juba teab.',
        },
        {
          title: 'Töötan koos meeskonnaga',
          body: 'Teen kokkulepitud uurimis-, analüüsi- ja kirjutamistööd, panustan praktilisse teostusse ning teen oma vastutusalas otsuseid. Töötan koos teostajatega, et saaksime järeldused ka kasutusele võtta.',
        },
        {
          title: 'Valmistan üleandmise ette',
          body: 'Jätan valmis materjalid, otsused, pooleliolevad ülesanded, nimelised vastutajad ja juhised töö jätkamiseks. Ajutine juhtimine hõlmab regulaarset töörütmi ning igakuiseid vahekokkuvõtteid.',
        },
      ]

  return (
    <SiteShell locale={locale} currentPath="/about">
      <AboutStructuredData content={c} locale={locale} />
      <section className={`section ${styles.opening}`}>
        <div className={`container about-opening ${styles.openingGrid}`}>
          <div>
            <p className="eyebrow">{c.eyebrow}</p>
            <h1>{c.title}</h1>
            <p className="page-hero__intro">{c.intro}</p>
            <div className="hero-actions">
              <BookingLink locale={locale} />
              <a className="text-link" href={socialLinks[0].href}>LinkedIn </a>
            </div>
            <nav className={styles.jumpLinks} aria-label={en ? 'On this page' : 'Sellel lehel'}>
              <a href="#biography">{en ? 'My story' : 'Minu lugu'}</a>
              <a href="#competencies">{en ? 'Experience and skills' : 'Kogemus ja oskused'}</a>
              <a href="#reading">{en ? 'Writing & conversations' : 'Kirjutised ja vestlused'}</a>
            </nav>
          </div>
          <img src="/images/sander-gansen.webp" alt="Sander Gansen" width={400} height={400} fetchPriority="high" />
        </div>
      </section>

      <section className="section section--beige">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{en ? 'How I work' : 'Kuidas ma töötan'}</p>
            <h2>{en ? 'I work through the decisions and their implementation.' : 'Mõtlen otsused läbi ja tegelen nende elluviimisega.'}</h2>
          </div>
          <div className="method-grid">
            {steps.map((step, i) => (
              <article key={step.title}>
                <span className="index">0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.highlights}`} aria-labelledby="experience-highlights">
        <div className="container">
          <p className="eyebrow" id="experience-highlights">{en ? 'Selected experience' : 'Valik minu kogemusi'}</p>
          <div className={styles.highlightGrid}>
            {c.highlights.map((item) => (
              <Link className={styles.highlight} href={pathFor(locale, item.href)} key={item.href}>
                <strong className={styles.highlightValue}>{item.value}</strong>
                <h2>{item.label}</h2>
                <p>{item.detail}</p>
                <span className="text-link">{en ? 'Read the project story' : 'Loe projektist lähemalt'} </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="biography" aria-labelledby="biography-title">
        <div className={`container ${styles.biographyLayout}`}>
          <aside className={styles.contents}>
            <p className="eyebrow">{c.biographyEyebrow}</p>
            <h2 id="biography-title">{c.biographyTitle}</h2>
            <nav aria-label={en ? 'Biography sections' : 'Eluloo osad'}>
              {c.sections.map((section) => <a href={`#${section.id}`} key={section.id}>{section.title}</a>)}
            </nav>
          </aside>
          <div className={`prose ${styles.biography}`}>
            {c.sections.map((section) => (
              <section className={styles.chapter} id={section.id} aria-labelledby={`${section.id}-title`} key={section.id}>
                <h3 id={`${section.id}-title`}>{section.title}</h3>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.links?.length ? (
                  <nav className={styles.chapterLinks} aria-label={en ? `More on ${section.title}` : `Lähemalt: ${section.title}`}>
                    {section.links.map((link) => <Link href={pathFor(locale, link.href)} key={link.href}>{link.label} </Link>)}
                  </nav>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy" id="competencies" aria-labelledby="competencies-title">
        <div className="container">
          <div className={`section-heading ${styles.sectionHeading}`}>
            <p className="eyebrow">{en ? 'Experience and skills' : 'Kogemus ja oskused'}</p>
            <h2 id="competencies-title">{c.competenciesTitle}</h2>
            <p>{c.competenciesIntro}</p>
          </div>
          <div className={styles.competencyGrid}>
            {c.competencies.map((item, index) => (
              <article className={styles.competency} key={item.title}>
                <span className="index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--beige" aria-labelledby="personal-title">
        <div className={`container ${styles.personalLayout}`}>
          <div><p className="eyebrow">{en ? 'Beyond work' : 'Töö kõrvalt'}</p><h2 id="personal-title">{c.personalTitle}</h2></div>
          <div className="prose">
            {c.personalParagraphs.map((paragraph, index) => (
              <p key={paragraph}>
                {paragraph}
                {index === 2 ? (
                  <>
                    {en ? ' My profile is on ' : ' Minu profiil on '}
                    <a href="https://boardgamegeek.com/profile/harpiewitch">{en ? 'BoardGameGeek' : 'BoardGameGeekis'}</a>.
                  </>
                ) : null}
              </p>
            ))}
            <blockquote className={styles.motto} lang="en">{c.motto}</blockquote>
          </div>
        </div>
      </section>

      <section className="section" id="reading" aria-labelledby="reading-title">
        <div className="container">
          <div className="section-heading"><p className="eyebrow">{en ? 'In my own words' : 'Minu enda sõnadega'}</p><h2 id="reading-title">{c.readingTitle}</h2><p>{c.readingIntro}</p></div>
          <div className={styles.readingGrid}>
            {c.reading.map((item) => {
              const post = posts.find((post) => post.slug === item.slug)
              if (!post) throw new Error(`About reading link is missing: ${locale}/${item.slug}`)
              return <Link className={styles.readingCard} href={pathFor(locale, `/writing/${item.slug}`)} key={item.slug}><p className="meta">{post.readingTime}</p><h3>{post.title}</h3><p>{item.reason}</p><span className="text-link">{en ? 'Read the essay' : 'Loe kirjutist'} </span></Link>
            })}
          </div>
          <div className={styles.press}>
            <h3>{c.pressTitle}</h3><p>{c.pressIntro}</p>
            <ul>{c.press.map((item) => <li key={item.url}><span>{item.publisher}</span><a href={item.url} target="_blank" rel="noreferrer">{item.title} </a></li>)}</ul>
            <Link className="text-link" href={pathFor(locale, '/writing/press')}>{en ? 'All press, interviews & published opinions' : 'Kõik kajastused, intervjuud ja avaldatud arvamused'} </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container closing-panel">
          <div><h2>{c.closingTitle}</h2><p>{c.closingBody}</p><Link className="text-link" href={pathFor(locale, '/services')}>{en ? 'Explore ways to work together' : 'Vaata koostööviise'} </Link></div>
          <BookingLink locale={locale} />
        </div>
      </section>
    </SiteShell>
  )
}
