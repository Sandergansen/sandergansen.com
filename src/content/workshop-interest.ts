// An announcement is not a ticketed event. Add a confirmed Fienta record only when
// exact dates, organiser terms and registration are available. This notice expires
// on the next static build after November 2026; remove/replace it when details change.
export const workshopInterest = {
  title: 'Kellelt ostab masin?',
  subtitle: 'Kas ostja või tema agent leiab teie pakkumise?',
  englishTitle: 'Who does the machine buy from?',
  englishSubtitle: 'Can the buyer - or their agent - find your offer?',
  hosts: 'Sander Gansen & Matis Metsala',
  visibleUntil: '2026-12-01T00:00:00+02:00',
  timing: { en: 'Late November 2026', et: '2026. aasta novembri lõpus' },
  description: {
    en: 'I am hosting this workshop with Matis Metsala to look at how buyers find your products through search, AI answers or purchasing agents. We will work through customer questions to see which facts buyers need to compare offers and how your team can avoid looking up the same information for every enquiry.',
    et: 'Korraldan töötoa koos Matis Metsalaga. Vaatame, kuidas ostja leiab teie tooteid otsingu, AI-vastuste või ostuagentide kaudu. Kliendiküsimuste põhjal arutame, millist infot ostja pakkumiste võrdlemiseks vajab ja kuidas teie meeskond saaks vältida samade andmete korduvat otsimist iga päringu jaoks.',
  },
  note: {
    en: 'I will share the date, venue, programme and registration details once they are confirmed. Your email expresses interest only; it does not reserve a place or subscribe you to the newsletter.',
    et: 'Saadan kuupäeva, koha, kava ja registreerimisinfo, kui need on kinnitatud. E-kirjaga annad praegu ainult huvist märku; see ei broneeri kohta ega lisa sind uudiskirja saajate hulka.',
  },
}
export function getWorkshopInterest(locale: 'en' | 'et' = 'et') {
  if (Date.now() >= new Date(workshopInterest.visibleUntil).getTime()) return undefined
  return {
    ...workshopInterest,
    title: locale === 'en' ? workshopInterest.englishTitle : workshopInterest.title,
    subtitle: locale === 'en' ? workshopInterest.englishSubtitle : workshopInterest.subtitle,
  }
}
