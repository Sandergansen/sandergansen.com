import Image from 'next/image'
import Link from 'next/link'
import { SiteShell, BookingLink } from '@/components/site-shell'
import { FeaturedSnippet } from '@/components/discovery'
import { getEvidencePosts } from '@/lib/writing'
import { pathFor, siteUrl, type Locale } from '@/content/site'
import { offerSignalCopy } from '@/content/offersignal'
import styles from './offersignal.module.css'

export function OfferSignalPage({ locale }: { locale: Locale }) {
  const c = offerSignalCopy[locale]
  const en = locale === 'en'
  const evidence = getEvidencePosts(locale)
  const research = c.evidence.flatMap(selection => {
    const post = evidence.find(item => item.slug === selection.slug)
    return post ? [{ post, selection }] : []
  })
  const url = `${siteUrl}${pathFor(locale, '/offersignal')}/`
  const primaryClass = `button button--primary ${styles.primary}`
  const lightClass = `button button--light ${styles.light}`
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: c.faqs.map(f => ({
      '@type': 'Question', name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: 'OfferSignal',
    url,
    serviceType: en ? 'Commercial data diagnostics, reusable data, technical discovery and an external purchasing-agent enquiry pilot' : 'Kommertsandmete diagnostika, korduskasutatav andmekiht, tehniline leitavus ja välise ostuagendi päringupiloot',
    description: c.answer,
    audience: { '@type': 'BusinessAudience', audienceType: c.audience },
    serviceOutput: c.layers.map(layer => ({
      '@type': 'CreativeWork',
      name: layer.title,
      url: `${url}#${layer.id}`,
      inLanguage: locale,
      description: `${layer.output} ${layer.value} ${layer.gate}`,
    })),
  }

  return <SiteShell locale={locale} currentPath="/offersignal">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="offersignal-heading">
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <p className="eyebrow">{c.eyebrow}</p>
            <h1 id="offersignal-heading">{c.title}</h1>
            <p className={styles.intro}>{c.intro}</p>
            <p className={styles.personal}>{c.personal}</p>
            <div className={styles.actions}>
              <BookingLink locale={locale} className={lightClass} label={en ? 'Discuss your enquiry process' : 'Räägime sinu päringutööst'} />
              <a className={`button ${styles.secondary}`} href="#service-steps">{en ? 'See the four steps' : 'Vaata nelja etappi'} <span aria-hidden="true">↓</span></a>
            </div>
            <p className={styles.heroNote}>{c.heroNote}</p>
          </div>
          <aside className={styles.heroAside} aria-labelledby="commercial-path-heading">
            <p className="eyebrow">{en ? 'Data and buyer assistance' : 'Andmed ja ostja abistamine'}</p>
            <h2 id="commercial-path-heading">{c.heroAsideTitle}</h2>
            <p>{c.heroAsideBody}</p>
            <ol>
              {c.layers.map((layer, i) => <li key={layer.id}>
                <a href={`#${layer.id}`}><span className={styles.pathNumber} aria-hidden="true">0{i + 1}</span><span>{layer.shortTitle}</span><span aria-hidden="true">↓</span></a>
              </li>)}
            </ol>
          </aside>
        </div>
      </section>

      <section className={styles.outcomes} aria-labelledby="outcomes-heading">
        <div className="container">
          <h2 id="outcomes-heading" className={styles.smallHeading}>{c.outcomesTitle}</h2>
          <div className={styles.threeColumns}>
            {c.outcomes.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.body}</p></div>)}
          </div>
        </div>
      </section>

      <nav className={`container ${styles.contents}`} aria-label={en ? 'On this page' : 'Sellel lehel'}>
        <span>{en ? 'On this page' : 'Sellel lehel'}</span>
        <a href="#business-fit">{en ? 'Problem and fit' : 'Probleem ja sobivus'}</a>
        <a href="#service-steps">{en ? 'Four steps' : 'Neli etappi'}</a>
        <a href="#buyer-example">{en ? 'Pilot review' : 'Piloodi hindamine'}</a>
        <a href="#scope-investment">{en ? 'Scope and budget' : 'Töömaht ja eelarve'}</a>
        <a href="#research">{en ? 'Research articles' : 'Uurimusartiklid'}</a>
        <a href="#faq">{en ? 'Questions' : 'Küsimused'}</a>
      </nav>

      <section id="business-fit" className={styles.section} aria-labelledby="problem-heading">
        <div className={`container ${styles.twoColumns}`}>
          <div>
            <p className="eyebrow">{en ? 'The sales problem' : 'Müügitöö probleem'}</p>
            <h2 id="problem-heading">{c.problemTitle}</h2>
            {c.problem.map(p => <p key={p}>{p}</p>)}
          </div>
          <div className={styles.fitPanel}>
            <h3>{c.fitTitle}</h3>
            <ul>{c.fit.map(item => <li key={item}>{item}</li>)}</ul>
            <p>{c.fitBody}</p>
          </div>
        </div>
        <div className={`container ${styles.definition}`}>
          <FeaturedSnippet question={en ? 'What is OfferSignal?' : 'Mis on OfferSignal?'} answer={c.answer} attribution="OfferSignal" />
        </div>
      </section>

      <section className={`${styles.section} ${styles.beige}`} aria-labelledby="facts-heading">
        <div className="container">
          <div className={styles.sectionHeading}>
            <p className="eyebrow">{en ? 'The data foundation' : 'Andmealus'}</p>
            <h2 id="facts-heading">{c.factsTitle}</h2>
            <p>{c.factsBody}</p>
          </div>
          <div className={styles.factGrid}>
            {c.factGroups.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.body}</p></div>)}
          </div>
          <div className={styles.accessNote}><h3>{c.factsAccessTitle}</h3><p>{c.factsAccessBody}</p></div>
        </div>
      </section>

      <section id="service-steps" className={styles.section} aria-labelledby="service-steps-heading">
        <div className="container">
          <div className={styles.sectionHeading}>
            <p className="eyebrow">{en ? 'Working together' : 'Koostöö ülesehitus'}</p>
            <h2 id="service-steps-heading">{c.layersTitle}</h2>
            <p>{c.layersIntro}</p>
            <nav className={styles.stageNav} aria-label={c.navigationLabel}>
              {c.layers.map((layer, i) => <a key={layer.id} href={`#${layer.id}`}><span aria-hidden="true">0{i + 1}</span>{layer.shortTitle}</a>)}
            </nav>
          </div>
          <div className={styles.steps}>
            {c.layers.map((layer, i) => <article id={layer.id} aria-labelledby={`${layer.id}-heading`} className={styles.step} key={layer.id}>
              <div className={styles.stepIntro}>
                <span className={styles.stepNumber} aria-hidden="true">0{i + 1}</span>
                <h3 id={`${layer.id}-heading`}>{layer.title}</h3>
                <p>{layer.body}</p>
              </div>
              <dl className={styles.deliverables}>
                <div><dt>{c.labels.output}</dt><dd>{layer.output}</dd></div>
                <div><dt>{c.labels.value}</dt><dd>{layer.value}</dd></div>
                <div className={styles.decision}><dt>{c.labels.gate}</dt><dd>{layer.gate}</dd></div>
              </dl>
            </article>)}
          </div>
        </div>
      </section>

      <section id="scope-investment" className={styles.section} aria-labelledby="scope-heading">
        <div className={`container ${styles.scopeGrid}`}>
          <div>
            <p className="eyebrow">{en ? 'The proposal' : 'Pakkumine'}</p>
            <h2 id="scope-heading">{c.scopeTitle}</h2>
            <div className={styles.scopeCopy}>
              {c.scope.map((p, i) => <div key={c.scopeTitles[i]}><h3>{c.scopeTitles[i]}</h3><p>{p}</p></div>)}
            </div>
          </div>
          <aside className={styles.callPanel} aria-labelledby="fit-call-heading">
            <p className="eyebrow">{en ? 'Our first conversation' : 'Esimene vestlus'}</p>
            <h3 id="fit-call-heading">{c.callTitle}</h3>
            <p>{c.callBody}</p>
            <BookingLink locale={locale} className={lightClass} label={en ? 'Book an introductory call' : 'Broneeri tutvumiskõne'} />
          </aside>
        </div>
        <div className={`container ${styles.later}`}>
          <h3>{c.laterTitle}</h3>
          <p>{c.later[0]}</p>
          <details><summary>{c.laterOptionsLabel}</summary><ul>{c.later.slice(1).map(p => <li key={p}>{p}</li>)}</ul></details>
        </div>
      </section>

      <section id="buyer-example" className={`${styles.section} ${styles.navy}`} aria-labelledby="measurement-heading">
        <div className="container">
          <div className={styles.sectionHeading}>
            <p id="example-heading" className="eyebrow">{en ? 'Acceptance and measurement' : 'Vastuvõtt ja mõõtmine'}</p>
            <h2 id="measurement-heading">{c.measureTitle}</h2><p>{c.measure}</p>
          </div>
          <div className={styles.measureGrid}>
            {c.measureItems.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.body}</p></div>)}
          </div>
          <p className={styles.measureNote}>{c.measureNote}</p>
        </div>
      </section>

      <section id="research" className={styles.section} aria-labelledby="research-heading">
        <div className="container">
          <div className={styles.sectionHeading}>
            <p className="eyebrow">{en ? 'Research and practical decisions' : 'Uurimused ja praktilised otsused'}</p>
            <h2 id="research-heading">{c.researchTitle}</h2><p>{c.researchIntro}</p>
          </div>
          <div className={styles.researchGrid}>
            {research.map(({ post, selection }) => <article key={post.slug}>
              <Link className={styles.researchCard} href={pathFor(locale, `/research/${post.slug}`)}>
                {post.image ? <div className={`${styles.researchImage}${post.imageDarkBackground ? ` ${styles.darkImage}` : ''}`}>
                  <Image src={post.image} alt={selection.imageAlt} width={post.imageWidth || 800} height={post.imageHeight || 450} unoptimized />
                </div> : null}
                <div className={styles.researchCopy}>
                  <h3>{selection.title}</h3><p>{selection.reason}</p>
                  <span className={styles.readArticle}>{en ? 'Read research article' : 'Loe uurimusartiklit'} <span aria-hidden="true"></span></span>
                  {!en && post.bodyLanguage === 'en' ? <span className={styles.articleLanguage}>Artikkel inglise keeles</span> : null}
                  {post.imageSourceLabel ? <small>{en ? 'Visual source' : 'Visuaali allikas'}: {post.imageSourceLabel}</small> : null}
                </div>
              </Link>
            </article>)}
          </div>
          <Link className={`text-link ${styles.allResearch} ${styles.textLink}`} href={pathFor(locale, '/research')}>{en ? 'All research articles' : 'Kõik uurimusartiklid'} <span aria-hidden="true"></span></Link>
        </div>
      </section>

      <section id="faq" className={`${styles.section} ${styles.beige}`} aria-labelledby="faq-heading">
        <div className={`container ${styles.faqContainer}`}>
          <p className="eyebrow">{en ? 'Before we start' : 'Enne alustamist'}</p>
          <h2 id="faq-heading">{en ? 'Questions to discuss before starting' : 'Küsimused, mis tasub enne läbi rääkida'}</h2>
          <div className={styles.faqList}>
            {c.faqs.map(f => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="closing-heading">
        <div className={`container ${styles.closing}`}>
          <div>
            <p className="eyebrow">{en ? 'Your recurring enquiry' : 'Sinu korduv päring'}</p>
            <h2 id="closing-heading">{en ? 'Which enquiry sends your team back to the same files?' : 'Milline päring viib su tiimi ikka samade failide juurde tagasi?'}</h2>
            <p>{en ? 'Tell us where the buyer or your team gets stuck. We can look at the process together and decide whether OfferSignal is a useful fit.' : 'Räägi meile, kus ostja või sinu tiim takerdub. Saame protsessi koos läbi vaadata ja otsustada, kas OfferSignalist oleks abi.'}</p>
          </div>
          <BookingLink locale={locale} className={primaryClass} label={en ? 'Discuss your enquiry process' : 'Räägime sinu päringutööst'} />
        </div>
      </section>
    </div>
  </SiteShell>
}
