import { getWorkshopInterest } from '@/content/workshop-interest'
import type { Locale } from '@/content/site'

export function workshopMetadataCopy(locale: Locale, collaborative = false) {
  const interest = getWorkshopInterest(locale)
  if (locale === 'en') return {
    title: collaborative ? 'Collaborative Workshops' : interest ? 'Business & AI Workshops: Who does the machine buy from?' : 'Business & AI Workshops and Future Events',
    description: interest
      ? 'I am hosting “Who does the machine buy from?” with Matis Metsala in late November 2026. The workshop covers product data and how buyers find your offer. We have also prepared additional workshops that cover AI-era procurement, product information, agent permissions and export discoverability; email me to express interest. Registration is not open yet.'
      : 'Prepared executive workshops and collaborative sessions with Matis Metsala. See current public sessions or discuss a private workshop.',
  }
  return {
    title: collaborative ? 'Koostöös tehtud töötoad' : interest ? 'Äri- ja AI töötoad: Kellelt ostab masin?' : 'Äri- ja AI töötoad ning tulevased sündmused',
    description: interest
      ? 'Korraldan Matis Metsalaga töötoa „Kellelt ostab masin?” 2026. aasta novembri lõpus. Arutame tooteandmeid ja pakkumise leitavust. Oleme ettevalmistanud ka teisi töötubasid mis käsitlevad AI-ajastu hankeprotsesse, tooteinfot, agentide õigusi ja ekspordi leitavust; huvi korral kirjuta mulle. Registreerumine pole veel avatud.'
      : 'Ettevalmistatud juhtimistöötoad ja koostöösessioonid Matis Metsalaga. Vaata praegusi avalikke sessioone või arutame privaatset töötuba.',
  }
}
