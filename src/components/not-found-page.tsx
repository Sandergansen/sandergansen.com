'use client'
import { useEffect, useState } from 'react'

type Language = 'en' | 'et'

const copy = {
  en: {
    skip: 'Skip to content', homeLabel: 'Sander Gansen home', languages: 'Page language',
    error: 'Error 404', aside: 'The Force is fine. The link isn’t.',
    title: 'This isn’t the page you’re looking for.',
    intro: 'The link may be old, the address may contain a typo, or the page may have moved. Here are a few better places to start.',
    home: 'Back to the homepage', writing: 'Read my writing', talk: 'Let’s talk',
    explore: 'Or keep exploring', recovery: 'Find your next page',
    destinations: [['services', 'Services'], ['projects', 'Selected work'], ['research', 'Research'], ['about', 'About me'], ['faq', 'FAQ']],
    privacy: 'Privacy', terms: 'Terms', legal: 'Privacy and terms',
    pageTitle: 'Page not found - Sander Gansen',
  },
  et: {
    skip: 'Otse sisuni', homeLabel: 'Sander Ganseni avaleht', languages: 'Lehe keel',
    error: 'Viga 404', aside: 'Jõuga on kõik korras. Lingiga mitte.',
    title: 'See pole leht, mida otsid.',
    intro: 'Link võib olla aegunud, aadressis võib olla trükiviga või leht on kolinud. Siit saad edasi liikuda.',
    home: 'Tagasi avalehele', writing: 'Vaata minu kirjutisi', talk: 'Räägime',
    explore: 'Või vaata edasi', recovery: 'Leia järgmine leht',
    destinations: [['services', 'Teenused'], ['projects', 'Valik tehtud töid'], ['research', 'Uurimused'], ['about', 'Minust'], ['faq', 'KKK']],
    privacy: 'Privaatsus', terms: 'Tingimused', legal: 'Privaatsus ja tingimused',
    pageTitle: 'Lehte ei leitud - Sander Gansen',
  },
}

export function NotFoundPage() {
  // Firebase serves one shared static error document. Keep a complete English
  // fallback in its HTML, then select Estonian from the actual requested URL.
  const [language, setLanguage] = useState<Language>('en')
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const pathname = window.location.pathname
    setLanguage(pathname === '/et' || pathname.startsWith('/et/') ? 'et' : 'en')
    setReady(true)
  }, [])
  useEffect(() => { document.title = copy[language].pageTitle }, [language])
  const c = copy[language]
  const base = language === 'et' ? '/et' : ''
  const home = `${base}/`

  return (
    <div className="sg-not-found" lang={language}>
      <a className="skip-link" href="#main-content">{c.skip}</a>
      <header className="sg-not-found__header">
        <a className="sg-not-found__brand" href={home} aria-label={c.homeLabel}>
          <span className="sg-not-found__mark" aria-hidden="true">sg<span>·</span></span>
          <span>Sander<br />Gansen</span>
        </a>
        <nav className="sg-not-found__languageSwitch" aria-label={c.languages}>
          <button type="button" lang="en" disabled={!ready} aria-label="Read this page in English" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
          <button type="button" lang="et" disabled={!ready} aria-label="Loe seda lehte eesti keeles" aria-pressed={language === 'et'} onClick={() => setLanguage('et')}>ET</button>
        </nav>
        <noscript dangerouslySetInnerHTML={{ __html: '<a href="/et/" lang="et">Eesti avaleht</a>' }} />
      </header>

      <main className="sg-not-found__main" id="main-content">
        <div className="sg-not-found__status">
          <p className="sg-not-found__number" aria-hidden="true">404</p>
          <p className="sg-not-found__aside">{c.aside}</p>
        </div>
        <section className="sg-not-found__content" aria-labelledby="not-found-title">
          <p className="sg-not-found__error">{c.error}</p>
          <h1 id="not-found-title">{c.title}</h1>
          <p className="sg-not-found__intro">{c.intro}</p>
          <nav className="sg-not-found__actions" aria-label={c.recovery}>
            <a className="sg-not-found__homeButton" href={home}>{c.home}</a>
            <div className="sg-not-found__secondary">
              <a href={`${base}/writing/`}>{c.writing}</a>
              <a href={`${base}/book/`}>{c.talk}</a>
            </div>
          </nav>
          <nav className="sg-not-found__destinations" aria-label={c.explore}>
            <span>{c.explore}</span>
            {c.destinations.map(([route, label]) => <a key={route} href={`${base}/${route}/`}>{label}</a>)}
          </nav>
        </section>
      </main>

      <footer className="sg-not-found__footer">
        <p>Sander Gansen</p>
        <nav aria-label={c.legal}>
          <a href={`${base}/privacy/`}>{c.privacy}</a>
          <a href={`${base}/terms/`}>{c.terms}</a>
        </nav>
      </footer>
    </div>
  )
}
