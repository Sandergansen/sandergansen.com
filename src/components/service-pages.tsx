import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteShell, PageHero, BookingLink } from '@/components/site-shell'
import { pathFor, type Locale } from '@/content/site'
import { getService, servicesByLocale, type Service } from '@/content/services'
import { workshopAvailability } from '@/content/integrations'
import { ServiceStructuredData } from '@/components/structured-data'
import { Collaboration } from '@/components/collaboration'
import { WorkshopInterest } from '@/components/workshop-interest'
import { workshopProgrammes } from '@/content/workshop-interest'

const pageCopy = {
  en: {
    eyebrow: 'Product, business and market leadership',
    title: 'Product and business work with your team',
    intro: 'I work with executives of established companies on product decisions, offers and market entry. I can take on a focused assignment, lead an agreed area for a quarter or prepare a workshop before you commit people and budget.',
    book: 'Discuss the assignment · 25 minutes',
    primaryEyebrow: 'Standalone engagements',
    primaryTitle: 'The role you need me to take on',
    primaryIntro: 'I prepare a workshop when you need to examine a question before deciding. In a three-week assignment, I work with your team on a priority and make agreed changes. In an interim role, I lead the agreed area for 90 days. You can choose any of these independently.',
    detailLink: 'Explore the engagement',
    fee: 'Fee',
    allocation: 'Time and allocation',
    howToChoose: 'Choosing an engagement',
    chooseBody: 'A workshop suits a question that needs research and discussion before you allocate budget. The three-week assignment gives me time to investigate a priority and contribute to changes. If you need someone to take responsibility for a function or overall business direction, we can discuss an interim role.',
    practicalTitle: 'My contribution and your team’s role',
    practicalBody: 'I contribute to research, analysis, writing, product reviews and agreed practical work. I start from what your team knows and agree the brief, authority, access and people with you before starting. I hand over the decisions, completed material and responsibilities so the business can keep using the work.',
    specialists: 'Engineers, designers, developers and other specialists remain responsible for their own delivery. Their fees, software, advertising and travel are separate. I consider relevant legal and financial questions during the work and help arrange specialist review where needed.',
    collaborationEyebrow: 'Workshops with collaborators',
    collaborationTitle: 'AI-assisted buying, sales and procurement',
    collaborationBody: 'I also run workshops with collaborators, including Matis Metsala, on buying behaviour, sales, distribution and AI. We can cover discoverability, product information, agents in sales and procurement, risks and costs, using participant cases to prepare action plans.',
    collaborationLink: 'Explore collaborative workshops',
    events: workshopAvailability('en'),
    closingTitle: 'Discuss the work you have in mind',
    closingBody: 'Tell me which decision or responsibility needs attention, what your team already knows and what is getting in the way. In a 25-minute conversation, I can help assess whether I am a suitable person for the work and which people and resources it would need.',
    allServices: 'All services',
    openingTitle: 'Starting point',
    fitTitle: 'Suitable situations',
    optionsTitle: 'Areas to choose from',
    interimOptionsTitle: 'Leadership roles',
    workshopOptionsTitle: 'Questions for a workshop',
    collaborativeOptionsTitle: 'Workshop topics',
    optionsNote: 'We choose one of these areas and agree an assignment that fits the time available.',
    mandateNote: 'I can lead a function, a product or the overall business. We agree the breadth, authority and resources so the role fits the stated time allocation.',
    workshopNote: 'We choose one question. I can help assess an existing proposal or explore a new opportunity.',
    collaborativeNote: 'Each concept is a starting point. I agree the audience, collaborators and agenda with you for each engagement.',
    conceptsEyebrow: 'Next sessions',
    conceptsTitle: 'Prepared workshops, now taking enquiries',
    conceptsIntro: 'Each of these is already prepared: the format, examples and materials are in place. I am scheduling the next sessions and taking enquiries from companies and organisers. The announced “Who does the machine buy from?” session above is the first, planned for late November; an email about the others expresses interest only and does not reserve a place or buy a ticket.',
    conceptsCta: 'Email me to express interest',
    processTitle: 'Working process',
    collaborativeProcessTitle: 'Example workshop agenda',
    deliverablesTitle: 'Completed work and handover',
    collaborativeDeliverablesTitle: 'Checks and action planning',
    termsTitle: 'Scope and working terms',
    faqTitle: 'Questions before you decide',
    pageNav: 'On this page',
    relatedTitle: 'Other engagements',
    experienceTitle: 'Relevant experience',
    experienceBody: 'I worked with robotics and hardware at Robotex and as an interim CMO and team lead for more than 20 companies through Springrise. I have worked on applied-AI products since 2020. At Perxify, I worked on product and business direction across commerce, customer experience, AI and distribution.',
    projects: 'Explore projects and experience',
    writing: 'Read selected writing',
    about: 'More about my approach',
    topics: 'Related areas',
    sidebarTitle: 'At a glance',
    sidebarBody: 'Before starting, I agree the work and people involved with you, including which decisions remain with your business.',
    collaborativeSidebar: 'Tell me about the audience and business questions. I can then discuss the programme, collaborators and commercial arrangements with you.',
    detailClosingTitle: 'Discuss this engagement',
    detailClosingBody: 'Tell me about the situation and the material you already have. We can use a 25-minute conversation to assess fit, scope and the people needed before you commit to the work.',
  },
  et: {
    eyebrow: 'Toote-, äri- ja turule jõudmise juhtimine',
    title: 'Toote- ja äritöö koos teie meeskonnaga',
    intro: 'Töötan tegutsevate ettevõtete juhtidega tooteotsuste, pakkumiste ja turule jõudmise kallal. Võin võtta ette piiritletud ülesande, juhtida kokkulepitud valdkonda ühe kvartali või valmistada ette töötoa enne inimeste ja eelarve sidumist.',
    book: 'Arutame ülesannet · 25 minutit',
    primaryEyebrow: 'Iseseisvad koostöövormid',
    primaryTitle: 'Roll, milles saate mind kaasata',
    primaryIntro: 'Valmistan ette töötoa, kui vajate enne otsust ühe küsimuse uurimist ja arutamist. Kolmenädalase koostöö jooksul töötan meeskonnaga ühe prioriteedi kallal ja teen kokkulepitud muudatused. Ajutises juhtimisrollis vastutan valdkonna eest 90 päeva. Iga koostöövormi saab valida eraldi.',
    detailLink: 'Vaata koostöö sisu',
    fee: 'Tasu',
    allocation: 'Aeg ja töömaht',
    howToChoose: 'Koostöövormi valimine',
    chooseBody: 'Töötuba sobib küsimusele, mis vajab enne eelarve eraldamist uurimist ja arutelu. Kolmenädalane koostöö annab aega ühe prioriteedi uurimiseks ja muudatuste tegemiseks. Kui vajate inimest, kes võtaks vastutuse funktsiooni või äri üldsuuna eest, saame arutada ajutist juhtimisrolli.',
    practicalTitle: 'Minu panus ja teie meeskonna roll',
    practicalBody: 'Panustan uurimisse, analüüsi, kirjutamisse, toote hindamisse ja kokkulepitud praktilisse töösse. Lähtun teie meeskonna teadmistest ning lepin enne alustamist teiega kokku ülesande, otsustusõiguse, ligipääsud ja inimesed. Annan otsused, valmis materjalid ja vastutused üle nii, et ettevõte saab tööga edasi minna.',
    specialists: 'Insenerid, disainerid, arendajad ja teised spetsialistid vastutavad oma erialase töö eest. Nende tasud, tarkvara, reklaam ja reisikulud on eraldi. Arvestan töö käigus asjakohaste õiguslike ja rahaliste küsimustega ning aitan vajaduse korral korraldada erialase ülevaatuse.',
    collaborationEyebrow: 'Töötoad koostööpartneritega',
    collaborationTitle: 'AI-abiga ostmine, müük ja hanked',
    collaborationBody: 'Viin ka koostööpartneritega, sealhulgas Matis Metsalaga, läbi töötubasid ostukäitumise, müügi, turustamise ja AI kohta. Saame käsitleda leitavust, tooteinfot, agente müügis ja hangetes, riske ning kulusid. Osalejate juhtumite põhjal koostame tegevusplaane.',
    collaborationLink: 'Vaata koostööpartneritega töötubasid',
    events: workshopAvailability('et'),
    closingTitle: 'Arutame teie ülesannet',
    closingBody: 'Kirjeldage otsust või vastutust, mis vajab tähelepanu, meeskonna olemasolevaid teadmisi ja seda, mis edasiliikumist takistab. Aitan 25-minutilisel vestlusel hinnata, kas olen selle töö jaoks sobiv inimene ning milliseid inimesi ja ressursse vaja oleks.',
    allServices: 'Kõik koostööviisid',
    openingTitle: 'Lähtepunkt',
    fitTitle: 'Sobivad olukorrad',
    optionsTitle: 'Valdkonnad, mille vahel valida',
    interimOptionsTitle: 'Juhtimisrollid',
    workshopOptionsTitle: 'Küsimused töötoaks',
    collaborativeOptionsTitle: 'Töötoa teemad',
    optionsNote: 'Valime ühe neist valdkondadest ja lepime kokku ülesande, mis mahub ettenähtud aja sisse.',
    mandateNote: 'Võin juhtida funktsiooni, toodet või kogu ettevõtet. Lepime kokku ulatuse, otsustusõiguse ja ressursid, et roll sobiks ettenähtud ajamahuga.',
    workshopNote: 'Valime ühe küsimuse. Saan aidata hinnata olemasolevat ettepanekut või uurida uut võimalust.',
    collaborativeNote: 'Iga kontseptsioon on lähtepunkt. Lepin iga koostöö jaoks teiega kokku sihtrühma, koostööpartnerid ja kava.',
    conceptsEyebrow: 'Järgmised sessioonid',
    conceptsTitle: 'Ettevalmistatud töötoad, nüüd ootan päringuid',
    conceptsIntro: 'Kõik need töötoad on juba ette valmistatud: formaat, näited ja materjalid on olemas. Panen paika järgmised toimumisajad ja võtan vastu päringuid ettevõtetelt ja korraldajatelt. Ülal teatatud „Kellelt ostab masin?” on neist esimene ja kavandatud novembri lõppu; teiste kohta saadetud e-kiri väljendab ainult huvi ega broneeri kohta ega osta piletit.',
    conceptsCta: 'Kirjuta mulle, kui soovid osaleda',
    processTitle: 'Töökorraldus',
    collaborativeProcessTitle: 'Töötoa kavanäide',
    deliverablesTitle: 'Tehtud töö ja üleandmine',
    collaborativeDeliverablesTitle: 'Kontrollid ja tegevuste kavandamine',
    termsTitle: 'Töö ulatus ja tingimused',
    faqTitle: 'Küsimused enne otsustamist',
    pageNav: 'Sellel lehel',
    relatedTitle: 'Teised koostöövormid',
    experienceTitle: 'Asjakohane kogemus',
    experienceBody: 'Robotexis tegelesin robootika ja riistvaraga ning Springrise’is ajutise turundusjuhi ja meeskonnajuhina enam kui 20 ettevõttega. Rakendusliku AI toodetega olen töötanud alates 2020. aastast. Perxifys tegelesin toote- ja ärisuunaga, mis hõlmas kaubandust, kliendikogemust, AI-d ja turustamist.',
    projects: 'Vaata projekte ja kogemust',
    writing: 'Loe valitud kirjutisi',
    about: 'Lähemalt minu lähenemisest',
    topics: 'Seotud valdkonnad',
    sidebarTitle: 'Lühidalt',
    sidebarBody: 'Enne alustamist lepin teiega kokku töö ja kaasatavad inimesed, sealhulgas otsused, mis jäävad teie ettevõttele.',
    collaborativeSidebar: 'Kirjeldage sihtrühma ja ärilisi küsimusi. Saan seejärel teiega arutada programmi, koostööpartnereid ning tingimusi.',
    detailClosingTitle: 'Arutame seda koostöövormi',
    detailClosingBody: 'Kirjeldage olukorda ja olemasolevaid materjale. Saame 25-minutilisel vestlusel hinnata sobivust, töö ulatust ja vajalikke inimesi enne koostöö alustamist.',
  },
} as const

function ServiceFacts({ service, locale }: { service: Service; locale: Locale }) {
  const c = pageCopy[locale]
  return (
    <dl className="detail-facts">
      <div><dt>{c.fee}</dt><dd>{service.price}</dd></div>
      <div><dt>{c.allocation}</dt><dd>{service.time}</dd></div>
    </dl>
  )
}

function ServiceCard({ service, locale, number }: { service: Service; locale: Locale; number?: number }) {
  const c = pageCopy[locale]
  return (
    <article className="service-card">
      <p className="eyebrow">{number ? `${String(number).padStart(2, '0')} / ` : ''}{service.eyebrow}</p>
      <h3><Link href={pathFor(locale, `/services/${service.slug}`)}>{service.title}</Link></h3>
      <p>{service.summary}</p>
      <ServiceFacts service={service} locale={locale} />
      <Link className="text-link" href={pathFor(locale, `/services/${service.slug}`)}>
        {c.detailLink}
      </Link>
    </article>
  )
}

export function ServicesPage({ locale }: { locale: Locale }) {
  const c = pageCopy[locale]
  const services = servicesByLocale[locale]
  const collaborative = services.find((service) => service.slug === 'collaborative-workshops')!

  return (
    <SiteShell locale={locale} currentPath="/services">
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro}>
        <div className="hero-actions"><BookingLink locale={locale} label={c.book} /></div>
      </PageHero>

      <section className="section" aria-labelledby="engagements-title">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{c.primaryEyebrow}</p>
            <h2 id="engagements-title">{c.primaryTitle}</h2>
            <p>{c.primaryIntro}</p>
          </div>
          <div className="service-grid">
            {services.filter((service) => service.slug !== collaborative.slug).map((service, index) => (
              <ServiceCard service={service} locale={locale} number={index + 1} key={service.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="choose-title">
        <div className="container detail-layout">
          <div className="prose">
            <h2 id="choose-title">{c.howToChoose}</h2>
            <p>{c.chooseBody}</p>
            <h3>{c.practicalTitle}</h3>
            <p>{c.practicalBody}</p>
            <p>{c.specialists}</p>
          </div>
          <aside className="detail-sidebar" aria-labelledby="experience-title">
            <h3 id="experience-title">{c.experienceTitle}</h3>
            <p>{c.experienceBody}</p>
            <Link className="text-link" href={pathFor(locale, '/projects')}>{c.projects} </Link>
          </aside>
        </div>
      </section>

      <Collaboration locale={locale} />

      <section className="section" aria-labelledby="collaborative-title">
        <div className="container detail-layout">
          <div className="prose">
            <p className="eyebrow">{c.collaborationEyebrow}</p>
            <h2 id="collaborative-title">{c.collaborationTitle}</h2>
            <p>{c.collaborationBody}</p>
            <p>{c.events}</p>
            <Link className="text-link" href={pathFor(locale, `/services/${collaborative.slug}`)}>
              {c.collaborationLink}
            </Link>
          </div>
          <ServiceCard service={collaborative} locale={locale} />
        </div>
      </section>

      <section className="section">
        <div className="container closing-panel">
          <div><h2>{c.closingTitle}</h2><p>{c.closingBody}</p></div>
          <BookingLink locale={locale} label={c.book} />
        </div>
      </section>
    </SiteShell>
  )
}

export function ServiceDetailPage({ locale, slug }: { locale: Locale; slug: string }) {
  const service = getService(locale, slug)
  if (!service) notFound()

  const c = pageCopy[locale]
  const isCollaborative = slug === 'collaborative-workshops'
  const optionsTitle = isCollaborative
    ? c.collaborativeOptionsTitle
    : slug === 'interim-leadership'
      ? c.interimOptionsTitle
      : slug === 'business-ai-workshop'
        ? c.workshopOptionsTitle
        : c.optionsTitle
  const optionsNote = isCollaborative
    ? c.collaborativeNote
    : slug === 'interim-leadership'
      ? c.mandateNote
      : slug === 'business-ai-workshop'
        ? c.workshopNote
        : c.optionsNote
  const processTitle = isCollaborative ? c.collaborativeProcessTitle : c.processTitle
  const deliverablesTitle = isCollaborative ? c.collaborativeDeliverablesTitle : c.deliverablesTitle
  const sections = [
    { id: 'situation', label: c.openingTitle },
    { id: 'fit', label: c.fitTitle },
    { id: 'options', label: optionsTitle },
    { id: 'process', label: processTitle },
    { id: 'deliverables', label: deliverablesTitle },
    { id: 'terms', label: c.termsTitle },
    { id: 'questions', label: c.faqTitle },
  ]

  return (
    <SiteShell locale={locale} currentPath={`/services/${service.slug}`}>
      <ServiceStructuredData locale={locale} service={service} />
      <PageHero eyebrow={service.eyebrow} title={service.title} intro={service.kicker}>
        <div className="hero-actions">
          <BookingLink locale={locale} label={c.book} />
          <Link className="text-link" href={pathFor(locale, '/services')}>{c.allServices} </Link>
        </div>
      </PageHero>

      <section className="section">
        {isCollaborative ? <div className="container"><WorkshopInterest locale={locale} /></div> : null}
        {isCollaborative ? (
          <div className="container" style={{ marginTop: 45, marginBottom: 80 }}>
            <div className="section-heading">
              <p className="eyebrow">{c.conceptsEyebrow}</p>
              <h2 id="workshop-concepts-title">{c.conceptsTitle}</h2>
              <p>{c.conceptsIntro}</p>
            </div>
            <div className="service-grid" aria-labelledby="workshop-concepts-title">
              {workshopProgrammes[locale].map((programme) => (
                <article className="service-card" key={programme.slug}>
                  <p className="eyebrow">{programme.timing}</p>
                  <h3>{programme.title}</h3>
                  <p><strong>{programme.subtitle}</strong></p>
                  <p>{programme.description}</p>
                  <Link className="text-link" href={pathFor(locale, '/book')}>{c.conceptsCta}</Link>
                </article>
              ))}
            </div>
          </div>
        ) : null}
        <div className="container detail-layout">
          <div className="prose">
            <section className="detail-section" id="situation" aria-labelledby="situation-title">
              <h2 id="situation-title">{c.openingTitle}</h2>
              {service.intro.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>

            <section className="detail-section" id="fit" aria-labelledby="fit-title">
              <h2 id="fit-title">{c.fitTitle}</h2>
              <ul>{service.fit.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>

            <section className="detail-section" id="options" aria-labelledby="options-title">
              <h2 id="options-title">{optionsTitle}</h2>
              <p>{optionsNote}</p>
              {service.options.map((option) => (
                <article className="option-card" key={option.title}>
                  <h3>{option.title}</h3>
                  <p><strong>{option.question}</strong></p>
                  <p>{option.body}</p>
                </article>
              ))}
            </section>

            <section className="detail-section" id="process" aria-labelledby="process-title">
              <h2 id="process-title">{processTitle}</h2>
              <ol>
                {service.process.map((step) => (
                  <li key={step.title}><h3>{step.title}</h3><p>{step.body}</p></li>
                ))}
              </ol>
            </section>

            <section className="detail-section" id="deliverables" aria-labelledby="deliverables-title">
              <h2 id="deliverables-title">{deliverablesTitle}</h2>
              <ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>

            <section className="detail-section" id="terms" aria-labelledby="terms-title">
              <h2 id="terms-title">{c.termsTitle}</h2>
              <ul>{service.terms.map((term) => <li key={term}>{term}</li>)}</ul>
            </section>

            <section className="detail-section" id="questions" aria-labelledby="questions-title">
              <h2 id="questions-title">{c.faqTitle}</h2>
              <div className="faq-list">
                {service.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            {isCollaborative ? <p>{c.events}</p> : null}
          </div>

          <aside className="detail-sidebar" aria-labelledby="engagement-facts-title">
            <p className="eyebrow" id="engagement-facts-title">{c.sidebarTitle}</p>
            <h2>{service.shortTitle}</h2>
            <ServiceFacts service={service} locale={locale} />
            <p>{isCollaborative ? c.collaborativeSidebar : c.sidebarBody}</p>
            <BookingLink locale={locale} label={c.book} />
            <nav aria-label={c.pageNav}>
              <h3>{c.pageNav}</h3>
              <ul>{sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.label}</a></li>)}</ul>
            </nav>
            <div>
              <h3>{c.topics}</h3>
              <ul>{service.relatedTags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="related-services-title">
        <div className="container">
          <h2 id="related-services-title">{c.relatedTitle}</h2>
          <div className="service-grid">
            {servicesByLocale[locale].filter((other) => other.slug !== service.slug).map((other) => (
              <ServiceCard service={other} locale={locale} key={other.slug} />
            ))}
          </div>
          <nav className="related-links" aria-label={c.experienceTitle}>
            <Link href={pathFor(locale, '/projects')}>{c.projects} </Link>
            <Link href={pathFor(locale, '/writing')}>{c.writing} </Link>
            <Link href={pathFor(locale, '/about')}>{c.about} </Link>
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="container closing-panel">
          <div><h2>{c.detailClosingTitle}</h2><p>{c.detailClosingBody}</p></div>
          <BookingLink locale={locale} label={c.book} />
        </div>
      </section>
    </SiteShell>
  )
}
