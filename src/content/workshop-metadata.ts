import { getWorkshopInterest } from '@/content/workshop-interest'
import type { Locale } from '@/content/site'

export function workshopMetadataCopy(locale: Locale, collaborative = false) {
  const interest = getWorkshopInterest(locale)
  if (locale === 'en') return {
    title: collaborative ? 'Collaborative Workshops' : interest ? 'Business & AI Workshops: Who does the machine buy from?' : 'Business & AI Workshops and Future Events',
    description: interest
      ? 'I am hosting “Who does the machine buy from?” with Matis Metsala in late November 2026. The workshop covers product data and how buyers find your offer. Email me for details; registration is not open yet.'
      : 'Prepared executive workshops and collaborative sessions with Matis Metsala. See current public sessions or discuss a private workshop.',
  }
  return {
    title: collaborative ? 'Koostöös tehtud töötoad' : interest ? 'Äri- ja AI töötoad: Kellelt ostab masin?' : 'Äri- ja AI töötoad ning tulevased sündmused',
    description: interest
      ? 'Korraldan Matis Metsalaga töötoa „Kellelt ostab masin?” 2026. aasta novembri lõpus. Arutame tooteandmeid ja pakkumise leitavust. Huvi korral kirjuta mulle; registreerumine pole veel avatud.'
      : 'Ettevalmistatud juhtimistöötoad ja koostöösessioonid Matis Metsalaga. Vaata praegusi avalikke sessioone või arutame privaatset töötuba.',
  }
}
