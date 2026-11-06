import { getWorkshopInterest } from '@/content/workshop-interest'
import { workshopAvailability } from '@/content/integrations'
import type { Locale } from '@/content/site'

export function workshopNoticeText(original: string, locale: Locale, kind: 'faq' | 'privacy' | 'terms') {
  if (getWorkshopInterest()) return original
  const en = locale === 'en'
  const dated = ['Kellelt ostab masin?', 'Who does the machine buy from?', 'late-November 2026', '2026. aasta novembri'].some(marker => original.includes(marker))
  if (!dated) return original
    .replace('and the announced public workshop has not yet opened ticketing.', 'and current public-session availability is shown on the Workshops page.')
    .replace('ning välja kuulutatud avaliku töötoa piletimüük pole veel avatud.', 'ning praegune avalike sessioonide saadavus on töötubade lehel.')
  if (kind === 'privacy') return en
    ? 'For a workshop enquiry by direct email, we use the name, contact details and message you supply to respond about the relevant session. The late-November 2026 interest announcement is no longer active here; see the current Workshops page. An email link opens your own app and does not automatically subscribe you, purchase a ticket or confirm a place.'
    : 'Töötoa kohta otse e-kirjaga küsides kasutame sinu antud nime, kontaktandmeid ja sõnumit vastava sessiooni kohta vastamiseks. 2026. aasta novembri lõpu huvikutse pole siin enam aktiivne; vaata praegust töötubade lehte. E-kirja link avab sinu rakenduse ega liida automaatselt listiga, osta piletit ega kinnita kohta.'
  if (kind === 'terms') return en
    ? 'Private workshops are scoped by written agreement. The late-November 2026 interest announcement is no longer active here. See the current Workshops page for confirmed sessions; confirmed public ticketing uses the relevant Fienta event with its own date, venue, organiser and cancellation/refund terms. A general email enquiry is not registration, a ticket, a reserved seat, a contract or newsletter subscription. The relevant agreement, event terms and applicable mandatory rights control; no universal refund or rescheduling policy is invented.'
    : 'Privaatne töötuba piiritletakse kirjalikus kokkuleppes. 2026. aasta novembri lõpu huvikutse pole siin enam aktiivne. Kinnitatud sessioone vaata töötubade lehelt; avalik piletimüük kasutab vastavat Fienta sündmust koos kuupäeva, koha, korraldaja ning tühistamis- ja tagastusreeglitega. Üldine e-kirja päring pole registreerimine, pilet, broneeritud koht, leping ega uudiskirjaga liitumine. Määravad on vastav leping, sündmuse tingimused ja kohustuslikud õigused; universaalset tagastus- või ümberbroneerimispoliitikat ei mõelda välja.'
  return (en
    ? 'The late-November 2026 interest announcement is no longer active here. Check the current Workshops page or email Sander to discuss a private workshop or future session. A general enquiry does not book a ticket, confirm a place or subscribe you to a newsletter. '
    : '2026. aasta novembri lõpu huvikutse pole siin enam aktiivne. Vaata praegust töötubade lehte või kirjuta Sanderile, et arutada privaatset töötuba või tulevast sessiooni. Üldine päring ei broneeri piletit, kinnita kohta ega liida sind uudiskirjaga. ') + workshopAvailability(locale)
}
