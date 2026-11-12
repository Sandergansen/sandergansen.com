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

// Further prepared sessions on the same subject area. These are concepts, not dated
// events: dates, venues, prices and tickets are confirmed separately, and an email
// expresses interest only. Keep each description at the same level of detail as the
// announced workshop above.
export type WorkshopProgramme = {
  slug: string
  title: string
  subtitle: string
  description: string
  timing: string
}

export const workshopProgrammes: Record<'en' | 'et', WorkshopProgramme[]> = {
  en: [
    {
      slug: 'ai-era-procurement-for-management',
      title: 'The AI era of procurement for management',
      subtitle: 'What changes when buying starts with an agent, not a search box?',
      description: 'A session for management teams on how procurement is moving from portals and email threads to AI-assisted search, shortlists and agent enquiries. We look at what that changes for positioning, pricing and the sales process, and where your team needs a policy before the first agent asks a question.',
      timing: 'Late 2026 / early 2027',
    },
    {
      slug: 'product-information-read-by-the-machine',
      title: 'Product information read by the machine',
      subtitle: 'Is your catalogue clear to software, not only to people?',
      description: 'A working session on the product facts software uses to compare offers: attributes, units, variants, compatibility, prices and availability. We take your own catalogue and look at what an agent can read today, what it misreads and which fixes are worth doing first.',
      timing: 'Late 2026 / early 2027',
    },
    {
      slug: 'what-an-agent-is-permitted-to-do',
      title: 'What is an agent permitted to do?',
      subtitle: 'Where does automation stop and a person have to decide?',
      description: 'A workshop on the rules around buying and selling agents: what an agent may quote, promise, order or change, and which steps still need a person to approve. We work through cases from sales and procurement and write down the permissions, checks and limits your team can defend.',
      timing: 'Upcoming',
    },
    {
      slug: 'export-discoverability-in-the-ai-era',
      title: 'Export discoverability in the AI era',
      subtitle: 'Can a buyer in another market find you without a local team?',
      description: 'A session for exporters on how buyers in target markets search in their own language, what AI answers say about your company, and which local listings, directories and product facts decide whether you appear at all. We check a few markets and agree what to fix before the next fair or campaign.',
      timing: 'Upcoming',
    },
  ],
  et: [
    {
      slug: 'ai-aegne-hankeprotsess-juhtkonnale',
      title: 'AI-aegne hankeprotsess juhtkonnale',
      subtitle: 'Mis muutub, kui ostmine algab agendi, mitte otsingukasti kaudu?',
      description: 'Sessioon juhtkondadele: kuidas hanked liiguvad portaalide ja e-kirjadevahetuse juurest AI-abiga otsingu, lühinimekirjade ja agentide päringuteni. Vaatame, mida see muudab positsioneerimises, hinnastamises ja müügiprotsessis ning kus vajab teie meeskond reegleid enne, kui esimene agent küsimuse esitab.',
      timing: '2026. a lõpp / 2027. a algus',
    },
    {
      slug: 'tooteinfo-mida-masin-loeb',
      title: 'Tooteinfo, mida masin loeb',
      subtitle: 'Kas teie kataloog on arusaadav tarkvarale, mitte ainult inimesele?',
      description: 'Töösessioon tooteandmetest, mida tarkvara pakkumiste võrdlemiseks kasutab: omadused, ühikud, variandid, sobivus, hinnad ja saadavus. Võtame ette teie kataloogi ja vaatame, mida agent täna lugeda suudab, mida loeb valesti ja milliseid parandusi tasub kõigepealt teha.',
      timing: '2026. a lõpp / 2027. a algus',
    },
    {
      slug: 'mida-tohib-agent-teha',
      title: 'Mida tohib agent teha?',
      subtitle: 'Kus lõpeb automaatika ja algab inimese otsus?',
      description: 'Töötuba ostu- ja müügiagentide reeglitest: mida agent tohib pakkuda, lubada, tellida või muuta ning millised sammud vajavad endiselt inimese kinnitust. Võtame läbi juhtumid müügist ja hangetest ning paneme kirja õigused, kontrollid ja piirid, mida teie meeskond suudab kaitsta.',
      timing: 'Tulekul',
    },
    {
      slug: 'ekspordi-leitavus-ai-ajastul',
      title: 'Ekspordi leitavus AI ajastul',
      subtitle: 'Kas ostja teisel turul leiab teid ilma kohaliku meeskonnata?',
      description: 'Sessioon eksportijatele: kuidas ostjad sihtturgudel omas keeles otsivad, mida AI-vastused teie ettevõtte kohta ütlevad ning millised kohalikud loetelud, kataloogid ja tooteandmed otsustavad, kas teid üldse leitakse. Kontrollime paar turgu ja lepime kokku, mida parandada enne järgmist messi või kampaaniat.',
      timing: 'Tulekul',
    },
  ],
}
