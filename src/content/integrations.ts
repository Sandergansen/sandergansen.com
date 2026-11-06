// Public URLs only. Never place provider secrets in this file.
// Set the hosted form URL after the owner supplies/approves it.
import { getWorkshopInterest } from '@/content/workshop-interest'

export const newsletter = {
  signupUrl: '',
  providerName: 'Sender.net',
}

export type WorkshopEvent = {
  slug: string
  title: { en: string; et: string }
  description: { en: string; et: string }
  startsAt: string
  endsAt?: string
  timeZone: string
  location: { en: string; et: string }
  registrationUrl: string
  organiser: string
  priceLabel?: { en: string; et: string }
  ticketProvider?: 'Fienta'
}

// Add only confirmed future events; registrationUrl is the public Fienta ticket page.
export const workshopEvents: WorkshopEvent[] = []

export function getUpcomingWorkshops() {
  return workshopEvents.filter(event => new Date(event.startsAt).getTime() > Date.now()).sort((a,b) => a.startsAt.localeCompare(b.startsAt))
}
export function workshopAvailability(locale: 'en' | 'et') {
  const active = getUpcomingWorkshops().length > 0
  const interest = getWorkshopInterest(locale)
  if (interest && !active) return locale === 'en'
    ? `Sander Gansen and Matis Metsala will host “${interest.title}” in late November 2026. More information is coming soon. Email Sander to express interest; tickets and confirmed places are not available yet.`
    : 'Sander Gansen ja Matis Metsala korraldavad novembri lõpus 2026 töötoa „Kellelt ostab masin?”. Täpsem info tuleb peagi. Huvi märkimiseks kirjuta Sanderile; pileteid ega kinnitatud kohti veel ei pakuta.'
  return locale === 'en'
    ? active ? 'Confirmed public sessions are listed on the Workshops page, with Fienta event and ticket details.' : 'No public sessions are currently open for registration. Confirmed future dates will be listed on the Workshops page with Fienta ticket links.'
    : active ? 'Kinnitatud avalikud sessioonid ja Fienta piletiinfo on töötubade lehel.' : 'Praegu pole registreerimiseks avatud avalikke sessioone. Kinnitatud tulevased kuupäevad ja Fienta piletilingid lisatakse töötubade lehele.'
}
