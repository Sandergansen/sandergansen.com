import { getWorkshopInterest } from '@/content/workshop-interest'
import { emailAddress, type Locale } from '@/content/site'

export function WorkshopInterest({ locale }: { locale: Locale }) {
  const item = getWorkshopInterest(locale)
  if (!item) return null
  const en = locale === 'en'
  const subject = `${item.title} — ${en ? 'workshop interest' : 'soovin töötoa kohta infot'}`
  return <article className="event-card" aria-labelledby="workshop-interest-title">
    <p className="eyebrow">{item.timing[locale]} · {en ? 'Details soon / express interest by email' : 'Info peagi / anna huvist märku e-kirjaga'}</p>
    <h3 id="workshop-interest-title">{item.title}</h3><p><strong>{item.subtitle}</strong></p>
    <p>{item.hosts}</p><p>{item.description[locale]}</p>
    <a className="button button--primary" href={`mailto:${emailAddress}?subject=${encodeURIComponent(subject)}`}>{en ? 'Email me to express interest' : 'Kirjuta ja anna huvist märku'}</a>
    <p className="fine-print below-note">{item.note[locale]}</p>
  </article>
}
