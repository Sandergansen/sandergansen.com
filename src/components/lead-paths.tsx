import Link from 'next/link'
import { newsletter, getUpcomingWorkshops } from '@/content/integrations'
import { emailAddress, pathFor, type Locale } from '@/content/site'
import { getWorkshopInterest } from '@/content/workshop-interest'
import { WorkshopInterest } from '@/components/workshop-interest'

export function NewsletterBlock({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const en = locale === 'en'
  return <section className={`newsletter-block ${compact ? 'newsletter-block--compact' : ''}`} aria-labelledby={compact ? 'footer-newsletter-title' : 'newsletter-title'}>
    <div><p className="eyebrow">{en ? 'Stay in the conversation' : 'Hoia mõtetel silm peal'}</p><h2 id={compact ? 'footer-newsletter-title' : 'newsletter-title'}>{en ? 'Better questions. Useful reading.' : 'Paremad küsimused. Kasulikud lood.'}</h2><p>{en ? 'Agentic commerce, practical AI and the work of leading a business. Follow the writing and hear about future workshops.' : 'Agentkaubandus, praktiline AI ja ettevõtte juhtimise töö. Jälgi kirjutisi ja saa teada tulevastest töötubadest.'}</p></div>
    <div className="newsletter-action">{newsletter.signupUrl ? <><a className="button button--primary" href={newsletter.signupUrl} target="_blank" rel="noreferrer">{en ? 'Subscribe by email' : 'Liitu e-posti listiga'}</a><p className="fine-print">{en ? `Signup is handled by ${newsletter.providerName}. Choose to subscribe; unsubscribe in any email.` : `Liitumist haldab ${newsletter.providerName}. Liitumine on vabatahtlik; loobuda saad igas kirjas.`}</p></> : <><a className="button button--primary" href={`mailto:${emailAddress}?subject=${encodeURIComponent(en ? 'Please let me know about your newsletter and workshops' : 'Soovin infot kirjutiste ja töötubade kohta')}`}>{en ? 'Ask for updates by email' : 'Küsi uuendusi e-kirjaga'}</a><p className="fine-print">{en ? 'Opens an email request. Automatic newsletter signup is not connected yet.' : 'Avab e-kirja päringu. Automaatne uudiskirjaga liitumine pole veel ühendatud.'}</p></>}
      <Link className="fine-print" href={pathFor(locale, '/privacy')}>{en ? 'Privacy & external services' : 'Privaatsus ja välised teenused'}</Link>
    </div>
  </section>
}

export function UpcomingWorkshops({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  const upcoming = getUpcomingWorkshops()
  const interest = getWorkshopInterest()
  return <div className="event-list"><WorkshopInterest locale={locale} />{upcoming.length ? upcoming.map(event => <article className="event-card" key={event.slug}>
    <time dateTime={event.startsAt}>{new Intl.DateTimeFormat(en ? 'en-GB' : 'et-EE', { dateStyle: 'long', timeStyle: 'short', timeZone: event.timeZone }).format(new Date(event.startsAt))} · {event.timeZone}</time>
    <h3>{event.title[locale]}</h3><p>{event.description[locale]}</p><p>{event.location[locale]} · {event.organiser}</p>{event.priceLabel ? <p>{event.priceLabel[locale]}</p> : null}<a className="button button--primary" href={event.registrationUrl} target="_blank" rel="noreferrer">{en ? 'Details & registration' : 'Info ja registreerimine'}</a>
  </article>) : interest ? null : <div className="event-empty"><span className="event-empty-mark" aria-hidden="true"></span><div><h3>{en ? 'No public dates yet.' : 'Avalikke kuupäevi veel pole.'}</h3><p>{en ? 'No public workshop is open for registration here yet. You can discuss a private session for your team or request a note when dates are published.' : 'Siin pole praegu avalikku töötuba, kuhu registreeruda. Saame arutada sinu tiimi privaatset töötuba või saad paluda teadet uute kuupäevade avaldamisel.'}</p><Link className="text-link" href={pathFor(locale, '/services/business-ai-workshop')}>{en ? 'Explore a private workshop' : 'Vaata privaatset töötuba'}</Link></div></div>}</div>
}
