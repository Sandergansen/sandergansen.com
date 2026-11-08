export type Locale = 'en' | 'et'
export const siteUrl = 'https://sandergansen.com'
export const calendlyUrl = 'https://calendly.com/sander-gansen/lets-talk'
export const linkedInUrl = 'https://www.linkedin.com/in/sandergansen/'
export const emailAddress = 'sander@gansen.co'
export const phoneNumber = '+372 5621 8861'
export const socialLinks = [
  { label: 'LinkedIn', href: linkedInUrl },
  { label: 'X', href: 'https://x.com/sandergansen' },
  { label: 'Instagram', href: 'https://www.instagram.com/sandergansen/' },
  { label: 'Medium', href: 'https://medium.com/@sandergansen' },
  { label: 'Facebook', href: 'https://www.facebook.com/sandergansen/' },
]
export const navigation = {
  en: [{ href: '/services', label: 'Work with me' }, { href: '/offersignal', label: 'OfferSignal' }, { href: '/projects', label: 'Portfolio' }, { href: '/writing', label: 'My Blog' }, { href: '/research', label: 'AI Research' }, { href: '/workshops', label: 'Workshops' }],
  et: [{ href: '/services', label: 'Koostöö vormid' }, { href: '/offersignal', label: 'OfferSignal' }, { href: '/projects', label: 'Portfoolio' }, { href: '/writing', label: 'Minu Kirjutised' }, { href: '/research', label: 'Uurimused' }, { href: '/workshops', label: 'Töötoad' }],
}
export const content = {
  en: {
    navBook: 'Let’s talk', languageName: 'ET', footerLabel: 'Sander Gansen · Tallinn, Estonia',
    footerLine: 'A clear responsibility. Someone who does the work.',
    a11y: { skip: 'Skip to content', openNavigation: 'Open navigation', primaryNavigation: 'Primary navigation', mobileNavigation: 'Mobile navigation', workAreas: 'Ways to work together' },
    home: {
      eyebrow: 'Product, AI & Market Leadership',
      title: 'One priority. Real ownership.',
      intro: 'I work with executives of established companies. One focused assignment, interim leadership in an agreed field, or a prepared Business & AI Workshop. I do the thinking and the practical work with your team.',
      primaryCta: 'Discuss your priority', secondaryCta: 'Explore the services',
      proof: ['One focused assignment', 'Interim leadership', 'Business & AI Workshop'],
    },
    about: { title: 'An operator’s perspective. An executive’s responsibility.', intro: 'I’m Sander Gansen. I work alongside executives and their teams on product, business, marketing and applied AI. We agree the responsibility, authority and people needed - and then I contribute directly to getting the work done.' },
    book: { eyebrow: 'Start a conversation', title: 'What needs an owner?', intro: 'Bring the assignment, the leadership gap or the business question. In a 25-minute conversation, we can establish the useful scope, responsibility and people needed.', cta: 'Book a 25-minute conversation', directTitle: 'Prefer a direct introduction?', directBody: 'A short email is enough to describe the company, the situation and the decision ahead.' },
    projects: { eyebrow: 'Selected work', title: 'Built in the real world.', intro: 'Commerce infrastructure, robotics, technical businesses, logistics and communities. A selection of the products and organisations I’ve helped build, with recent work first.', back: 'All selected work', context: 'The situation', contribution: 'The work', next: 'What I took forward', evidence: 'Project context', sourceNote: 'Project notes describe the period shown. They are not statements of current availability or guaranteed results.' },
    writing: { eyebrow: 'Writing & ideas', title: 'The thinking behind the work.', intro: 'Long-form writing on agentic commerce, applied AI, product businesses and the experience of building them. Original essays and historical writing, kept in context.', read: 'Read the story', back: 'All writing', external: 'Follow the conversation', externalIntro: 'More writing and ongoing discussion.' },
  },
  et: {
    navBook: 'Räägime', languageName: 'EN', footerLabel: 'Sander Gansen · Tallinn, Eesti',
    footerLine: 'Selge vastutus. Keegi, kes teeb töö ära.',
    a11y: { skip: 'Liigu sisu juurde', openNavigation: 'Ava menüü', primaryNavigation: 'Peamenüü', mobileNavigation: 'Mobiilimenüü', workAreas: 'Koostööviisid' },
    home: {
      eyebrow: 'Toote-, AI- ja turundusejuhtimine', title: 'Üks prioriteet. Päris vastutus.',
      intro: 'Töötan tegutsevate ettevõtete juhtidega. Võtan ette ühe konkreetse ülesande, ajutise juhtimisvastutuse kokkulepitud valdkonnas või ettevalmistatud äri- ja AI töötoa. Teen koos sinu tiimiga nii mõttetöö kui ka praktilise töö.',
      primaryCta: 'Räägime sinu prioriteedist', secondaryCta: 'Vaata koostööviise',
      proof: ['Üks konkreetne ülesanne', 'Ajutine juhtimisvastutus', 'Äri- ja AI töötuba'],
    },
    about: { title: 'Ehitaja vaade. Juhi vastutus.', intro: 'Olen Sander Gansen. Töötan koos ettevõtete juhtide ja nende tiimidega toote, äri, turunduse ning rakendusliku AI kallal. Lepime kokku vastutuse, õigused ja vajalikud inimesed ning seejärel panustan otseselt töö tegemisse.' },
    book: { eyebrow: 'Alustame vestlusest', title: 'Mis vajab vastutajat?', intro: 'Võta kaasa ülesanne, juhtimislünk või äriküsimus. 25-minutilise kõne jooksul saame selgeks kasuliku töömahu, vastutuse ja inimesed, keda on vaja.', cta: 'Broneeri 25-minutiline kõne', directTitle: 'Eelistad otse kirjutada?', directBody: 'Lühikesest e-kirjast piisab, et kirjeldada ettevõtet, olukorda ja ees seisvat otsust.' },
    projects: { eyebrow: 'Valitud töö', title: 'Päriselus ehitatud.', intro: 'Kaubandustaristu, robootika, tehnoloogiaettevõtted, logistika ja kogukonnad. Valik toodetest ja organisatsioonidest, mida olen aidanud ehitada, uuem töö eespool.', back: 'Kogu valitud projektid', context: 'Olukord', contribution: 'Tehtud töö', next: 'Mida edasi kaasa võtsin', evidence: 'Projekti taust', sourceNote: 'Projektimärkmed kirjeldavad näidatud perioodi. Need ei ole väited praeguse saadavuse ega tulemusgarantii kohta.' },
    writing: { eyebrow: 'Kirjutised ja mõtted', title: 'Mõtted tehtud töö taga.', intro: 'Pikemad lood agentkaubandusest, rakenduslikust AI-st, tooteäridest ja nende ehitamise kogemusest. Esseede ja varasemate kirjutiste kogu koos algse kontekstiga.', read: 'Loe lugu', back: 'Kõik kirjutised', external: 'Jätka vestlust', externalIntro: 'Veel kirjutisi ja käimasolevaid arutelusid.' },
  },
} as const
export function pathFor(locale: Locale, path: string) { return locale === 'et' ? path === '/' ? '/et' : `/et${path}` : path }
export function otherLocalePath(locale: Locale, currentPath: string) { return pathFor(locale === 'en' ? 'et' : 'en', currentPath) }
