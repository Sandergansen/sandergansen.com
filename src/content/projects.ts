import type { Locale } from './site'

export type Project = {
  slug: string
  number: string
  period: string
  title: string
  shortTitle: string
  status: string
  role: string
  summary: string
  context: string[]
  contribution: string[]
  lesson: string
  evidence: string
  external?: { label: string; href: string }
}

const en: Project[] = [
  {
    slug: 'robotex', number: '01', period: '2017–2019', title: 'Robotex', shortTitle: 'Robotex',
    status: 'Historical project · source-backed account',
    role: 'Chief International Officer, later Chairman of the Board; then non-executive adviser.',
    summary: 'Robotex was an Estonia-based robotics education and event organisation with an international growth phase. I joined in 2017 to develop international relations and cooperation with businesses, universities and robotics organisations.',
    context: ['The work connected robotics education, festivals and innovation programmes.', 'A January 2019 source account described a network in 15 countries and plans for further expansion.', 'The Tallinn festivals combined competitions, conferences, exhibitions and workshops.'],
    contribution: ['Worked on international promotion, partnerships and network expansion.', 'Helped organise the international festival activity in Tallinn.', 'Supported strategy and introductions after stepping away from day-to-day operations.'],
    lesson: 'Technical education becomes more useful when it gives people a place to meet, test ideas and see the wider industry around the technology.',
    evidence: 'This is a historical note based on supplied writing and background material. It does not describe the organisation’s current structure or activity.',
  },
  {
    slug: 'shipitwise', number: '02', period: '2015–2019', title: 'Shipitwise → Speys', shortTitle: 'Shipitwise',
    status: 'Historical project · source-backed account',
    role: 'Head of marketing and later CMO; later adviser.',
    summary: 'Shipitwise was a logistics startup built to make international shipping easier to understand, quote and manage. It began as a consumer shipping service and later moved toward a B2B platform direction.',
    context: ['The product brought together logistics partners to prepare a route and quote for a customer.', 'The team entered Startup Wise Guys and used equity crowdfunding alongside other financing.', 'The supplied 2019 account says operations stopped; Speys later announced a planned merger covering assets, people and customer contracts.'],
    contribution: ['Helped bring the business into Startup Wise Guys and led marketing work.', 'Worked on the product story, growth and equity-crowdfunding campaigns.', 'Stayed available as an adviser after leaving the day-to-day role.'],
    lesson: 'A real customer problem is not always enough. Timing, integration realities and the practical cost of changing an old industry matter just as much.',
    evidence: 'This is a historical project record, not a statement of current Shipitwise or Speys activity, results or relationship.',
    external: { label: 'Read the 2019 post-mortem on Medium', href: 'https://medium.com/shipitwise/10-opportunities-emerged-after-shutting-down-shipitwise-738970d55a53' },
  },
  {
    slug: 'springrise', number: '03', period: '2019–2021 in supplied writing', title: 'Springrise', shortTitle: 'Springrise',
    status: 'Historical agency work · source-backed account',
    role: 'Founder and managing partner.',
    summary: 'Springrise was an agency context for practical marketing and digital-presence work. The source material describes bringing strategy together with the pages, content and channels that have to work in the real world.',
    context: ['Published material describes work around website updates, LinkedIn and other business pages, blog content and email newsletters.', 'A LinkedIn profile guide grew out of repeated practical profile reviews.', 'The direction was on-demand marketing leadership for a business preparing for its next stage.'],
    contribution: ['Worked with clients on marketing strategy and practical digital material.', 'Created guidance from recurring questions rather than starting every answer from zero.', 'Connected business needs with implementation across content, websites and channels.'],
    lesson: 'Good market work starts with the simple foundations. A clear profile, page or offer can remove more friction than another layer of activity.',
    evidence: 'The supplied sources describe historic Springrise work. They do not establish a current service catalogue, client roster or operating status.',
  },
  {
    slug: 'kiri', number: '04', period: '2020', title: 'Kiri', shortTitle: 'Kiri',
    status: 'Historical product exploration · source-backed account',
    role: 'Product and business work on an enterprise search solution.',
    summary: 'Kiri was an enterprise search product exploring how organisational knowledge could be easier to find. It used semantic models to understand what people meant, not only the exact words they typed.',
    context: ['The product connected to existing company information through an API and aimed to reduce manual tagging and knowledge-management overhead.', 'The source describes customer research, an MVP/beta period and a small group of companies testing fit.', 'One related product direction was later not pursued further.'],
    contribution: ['Worked on the product and business problem behind semantic knowledge discovery.', 'Explained the task in practical terms: finding the relevant information when the right keyword is not obvious.', 'Helped frame the service around a company’s existing documents and daily questions.'],
    lesson: 'The goal is not to create another place to store information. It is to help the right person find the right thing when they need it.',
    evidence: 'This historic account does not make a current availability, language-support, security or performance claim for Kiri.',
    external: { label: 'Read about Kiri on Medium', href: 'https://medium.com/kiriai/are-you-wasting-too-much-time-on-knowledge-management-7d4fb545f4b8' },
  },
  {
    slug: 'wof-labs', number: '05', period: '2021–2023', title: 'WOF Labs', shortTitle: 'World of Freight & Supplain',
    status: 'Historical venture and community work · source-backed account',
    role: 'CEO of WOF Labs; worked with co-founders on Supplain and World of Freight.',
    summary: 'WOF Labs explored a supply-chain protocol direction around shared information and infrastructure. World of Freight was the community and NFT layer around that work.',
    context: ['Supplain was intended to address logistics coordination, traceability and communication between supply-chain participants.', 'World of Freight built a community around the idea and its freight-vehicle NFT collection.', 'The source material records funding constraints, an unsuccessful planned merger and a paused period.'],
    contribution: ['Led WOF Labs and helped develop the supply-chain and community direction.', 'Worked on the practical story around a complex protocol and the people it would need to serve.', 'Learned in public from a difficult funding and execution path.'],
    lesson: 'A technology vision needs a real operating path. Community can create energy, but it cannot replace a clear product, funding and delivery plan.',
    evidence: 'This record describes a historical exploration. It is not a current protocol, token, financial-service or technical-capability promise.',
  },
  {
    slug: 'bananaconf', number: '06', period: '2024', title: 'BananaConf', shortTitle: 'BananaConf',
    status: 'Historical event and community work · source-backed account',
    role: 'Built and organised the industry event with the wider team.',
    summary: 'BananaConf grew out of NFT Tallinn after the team saw a need for better conversations between brands and technology builders. The aim was a wider industry event, not a conference for one narrow corner of Web3.',
    context: ['The 2024 Tallinn edition combined a main programme with side events.', 'Published material describes international participation by builders, creators and brands.', 'The predecessor event also taught a practical lesson: larger attendance and sponsorship do not automatically make an event financially simple.'],
    contribution: ['Helped shape, build and organise the event and its wider community programme.', 'Worked on international participation, partnerships and the commercial story around the programme.', 'Used the event format to bring people from different parts of a changing technology ecosystem into the same room.'],
    lesson: 'An event is not just a stage and a ticket. Its value comes from the people who meet, the conversations they continue and the business model that keeps the work possible.',
    evidence: 'This note is limited to the supplied 2024 account. It does not state a current event programme, partnership or outcome.',
  },
  {
    slug: 'raamatuhai', number: '07', period: 'Spring 2025–2026', title: 'Raamatuhai', shortTitle: 'Raamatuhai',
    status: 'Historical marketplace build · source-backed account',
    role: 'Co-built with Alvar Laigna as part of wider commerce and marketplace work.',
    summary: 'Raamatuhai was a book-marketplace experiment emerging from work around loyalty, commerce and marketplaces. The supplied writing describes a 2025 launch and a later pause in the form discussed there.',
    context: ['The team started by exploring loyalty programmes, then widened the direction toward commerce and marketplaces.', 'The published account describes practical marketplace flows around listing, shipping and returns.', 'The same account says funding delays led to a pause and that future work remained ahead.'],
    contribution: ['Co-built the marketplace direction alongside Alvar Laigna.', 'Worked through the product and business questions involved in a commerce infrastructure project.', 'Kept the work grounded in an operating setting rather than a slide-only concept.'],
    lesson: 'A marketplace is not complete when the interface is visible. The harder work is the operations, supply, trust and funding needed to keep the whole system moving.',
    evidence: 'This historical note does not claim current operation, full automation, user growth, funding or commercial results for Raamatuhai.',
  },
]

const et: Project[] = [
  {
    slug: 'robotex', number: '01', period: '2017–2019', title: 'Robotex', shortTitle: 'Robotex',
    status: 'Ajalooline projekt · allikapõhine ülevaade',
    role: 'Rahvusvaheliste suhete juht, hiljem juhatuse esimees; seejärel mitte-tegev nõustaja.',
    summary: 'Robotex oli Eesti-põhine robootikahariduse ja ürituste organisatsioon, millel oli rahvusvahelise kasvu periood. Liitusin 2017. aastal, et arendada rahvusvahelisi suhteid ja koostööd ettevõtete, ülikoolide ning robootikaorganisatsioonidega.',
    context: ['Töö sidus robootikaharidust, festivale ja innovatsiooniprogramme.', '2019. aasta jaanuari allikakirjeldus rääkis 15 riigis tegutsevast võrgustikust ja edasise laienemise plaanidest.', 'Tallinna festivalid ühendasid võistlusi, konverentse, näitusi ja töötubasid.'],
    contribution: ['Töötasin rahvusvahelise turunduse, partnerluste ja võrgustiku kasvatamisega.', 'Aitasin korraldada Tallinna rahvusvahelist festivali.', 'Pärast igapäevatööst eemaldumist toetasin strateegiat ja tutvuste loomist.'],
    lesson: 'Tehnoloogiaharidus muutub kasulikumaks siis, kui inimestel on koht kohtumiseks, ideede katsetamiseks ja tehnoloogia ümber oleva valdkonna nägemiseks.',
    evidence: 'See on ajalooline märge antud kirjutiste ja taustamaterjalide põhjal. See ei kirjelda organisatsiooni praegust struktuuri ega tegevust.',
  },
  {
    slug: 'shipitwise', number: '02', period: '2015–2019', title: 'Shipitwise → Speys', shortTitle: 'Shipitwise',
    status: 'Ajalooline projekt · allikapõhine ülevaade',
    role: 'Turundusjuht ja hiljem CMO; seejärel nõustaja.',
    summary: 'Shipitwise oli logistikastartup, mis ehitati rahvusvahelise transpordi leidmiseks, hinnastamiseks ja haldamiseks. See algas eraisikute saatmisteenusena ning liikus hiljem B2B platvormi suunas.',
    context: ['Toode ühendas logistikapartnereid, et kliendile marsruuti ja hinnapakkumist ette valmistada.', 'Tiim jõudis Startup Wise Guysi ning kogus muu rahastuse kõrval omakapitali ühisrahastust.', 'Antud 2019. aasta ülevaade ütleb, et tegevus peatati; hiljem teatas Speys kavandatud ühinemisest vara, inimeste ja kliendilepingute üle toomiseks.'],
    contribution: ['Aitasin ettevõttel jõuda Startup Wise Guysi ja vedasin turundust.', 'Töötasin tootelooga, kasvuga ja omakapitali ühisrahastuse kampaaniatega.', 'Pärast igapäevarollist lahkumist jäin nõustajana kättesaadavaks.'],
    lesson: 'Päris kliendiprobleemist üksi ei piisa. Ajastus, integratsioonide tegelikkus ja vana tööstusharu muutmise hind on sama olulised.',
    evidence: 'See on ajalooline projektikirjeldus, mitte väide Shipitwise’i või Speysi praeguse tegevuse, tulemuste või suhte kohta.',
    external: { label: 'Loe 2019. aasta post-mortemit Mediumist', href: 'https://medium.com/shipitwise/10-opportunities-emerged-after-shutting-down-shipitwise-738970d55a53' },
  },
  {
    slug: 'springrise', number: '03', period: '2019–2021 antud kirjutistes', title: 'Springrise', shortTitle: 'Springrise',
    status: 'Ajalooline agentuuritöö · allikapõhine ülevaade',
    role: 'Asutaja ja juhtivpartner.',
    summary: 'Springrise oli praktilise turunduse ja digitaalse kohalolu agentuuritöö kontekst. Allikmaterjal kirjeldab strateegia sidumist lehtede, sisu ja kanalitega, mis peavad päriselus töötama.',
    context: ['Avaldatud materjal kirjeldab tööd veebilehtede, LinkedIni ja teiste ettevõttekanalite, blogisisu ning e-kirjadega.', 'LinkedIni profiilide juhend kasvas välja korduvatest praktilistest profiiliülevaadetest.', 'Suund oli tellitava turundusjuhtimise tugi ettevõttele, mis valmistub oma järgmiseks etapiks.'],
    contribution: ['Töötasin klientidega turundusstrateegia ja praktiliste digimaterjalide kallal.', 'Tegin korduvatest küsimustest juhendeid, mitte ei alustanud iga vastust nullist.', 'Sidusin ärivajaduse sisu, veebilehtede ja kanalite päris teostusega.'],
    lesson: 'Hea turundustöö algab lihtsatest alustest. Selge profiil, leht või pakkumine eemaldab tihti rohkem hõõrdumist kui järjekordne aktiivsuse kiht.',
    evidence: 'Antud allikad kirjeldavad Springrise’i ajaloolist tööd. Need ei kinnita praegust teenuste nimekirja, kliendiportfelli ega tegevusstaatust.',
  },
  {
    slug: 'kiri', number: '04', period: '2020', title: 'Kiri', shortTitle: 'Kiri',
    status: 'Ajalooline tooteuuring · allikapõhine ülevaade',
    role: 'Toote- ja äritöö tähenduspõhise ettevõtteotsingu lahenduse juures.',
    summary: 'Kiri oli ettevõtteotsingu toode, mis uuris, kuidas organisatsiooni teadmised lihtsamini leitavaks teha. See kasutas tähenduspõhiseid mudeleid, et mõista, mida inimene küsib, mitte ainult täpselt sisestatud sõnu.',
    context: ['Toode ühendas olemasoleva ettevõtteinfo API kaudu ning pidi vähendama käsitsi sildistamist ja teadmushalduse käsitööd.', 'Allikad kirjeldavad kliendiuuringut, MVP/beetaperioodi ja väikest ettevõtete ringi, kes sobivust katsetasid.', 'Ühte seotud tootesuunda hiljem edasi ei arendatud.'],
    contribution: ['Töötasin tähenduspõhise teadmiste leidmise toote- ja äriprobleemiga.', 'Selgitasin ülesannet praktiliselt: leida õige info siis, kui õige märksõna ei ole ette teada.', 'Aitasin mõtestada teenust olemasolevate dokumentide ja igapäevaste küsimuste ümber.'],
    lesson: 'Eesmärk ei ole teha järjekordset kohta info salvestamiseks. Eesmärk on aidata õigel inimesel vajalik asi üles leida just siis, kui tal seda vaja on.',
    evidence: 'See ajalooline kirjeldus ei väida Kiri praegust saadavust, keeletoetust, turvalisust ega jõudlust.',
    external: { label: 'Loe Kirist Mediumis', href: 'https://medium.com/kiriai/are-you-wasting-too-much-time-on-knowledge-management-7d4fb545f4b8' },
  },
  {
    slug: 'wof-labs', number: '05', period: '2021–2023', title: 'WOF Labs', shortTitle: 'World of Freight & Supplain',
    status: 'Ajalooline ettevõtmine ja kogukonnatöö · allikapõhine ülevaade',
    role: 'WOF Labsi tegevjuht; töötasin koos kaasasutajatega Supplaini ja World of Freighti kallal.',
    summary: 'WOF Labs uuris tarneahela protokolli suunda ühise info ja taristu ümber. World of Freight oli selle töö kogukonna- ja NFT-kiht.',
    context: ['Supplaini mõte oli tegeleda logistika koordineerimise, jälgitavuse ja suhtlusega tarneahela osaliste vahel.', 'World of Freight ehitas idee ümber kogukonda ning veokite NFT-kollektsiooni.', 'Allikmaterjal kirjeldab rahastusraskusi, ebaõnnestunud kavandatud ühinemist ja pausi.'],
    contribution: ['Juhtisin WOF Labsi ning aitasin arendada tarneahela ja kogukonna suunda.', 'Töötasin selle kallal, kuidas keerukat protokolli ja selle kasutajaid selgelt selgitada.', 'Õppisin avalikult raskest rahastuse ja teostuse teekonnast.'],
    lesson: 'Tehnoloogiavisioon vajab päris toimimisviisi. Kogukond võib anda energiat, kuid ei asenda selget toodet, rahastust ja teostusplaani.',
    evidence: 'See kirjeldab ajaloolist uurimissuunda. See ei ole praegune protokolli-, tokeni-, finantsteenuse- ega tehnilise võimekuse lubadus.',
  },
  {
    slug: 'bananaconf', number: '06', period: '2024', title: 'BananaConf', shortTitle: 'BananaConf',
    status: 'Ajalooline ürituse- ja kogukonnatöö · allikapõhine ülevaade',
    role: 'Aitasin üritust ja selle ümber olevat programmi koos suurema tiimiga ehitada ning korraldada.',
    summary: 'BananaConf kasvas välja NFT Tallinnast pärast seda, kui tiim nägi vajadust parema suhtluse järele brändide ja tehnoloogiaehitajate vahel. Eesmärk oli laiem valdkonda ühendav üritus, mitte konverents ühele kitsale Web3 nurgale.',
    context: ['2024. aasta Tallinna üritus ühendas põhiprogrammi ja kõrvalüritusi.', 'Avaldatud materjal kirjeldab rahvusvahelist osalust ehitajate, loojate ja brändide poolt.', 'Eelkäija üritus õpetas ka praktilist asja: suurem osalejate arv ja sponsorite toetus ei tee ürituse rahalist poolt automaatselt lihtsaks.'],
    contribution: ['Aitasin kujundada, ehitada ja korraldada üritust ning selle ümber olevat kogukonnaprogrammi.', 'Töötasin rahvusvahelise osaluse, partnerluste ja programmi kommertsloo kallal.', 'Kasutasin ürituse vormi, et tuua muutuvat tehnoloogiamaailma eri osad samasse ruumi.'],
    lesson: 'Üritus ei ole lihtsalt lava ja pilet. Selle väärtus tuleb kohtuvatest inimestest, jätkuvatest vestlustest ja ärimudelist, mis võimaldab tööd jätkata.',
    evidence: 'See märge piirdub antud 2024. aasta ülevaatega. See ei väida praegust ürituseprogrammi, partnerlust ega tulemust.',
  },
  {
    slug: 'raamatuhai', number: '07', period: '2025. aasta kevad – 2026', title: 'Raamatuhai', shortTitle: 'Raamatuhai',
    status: 'Ajalooline turuplatsi ehitus · allikapõhine ülevaade',
    role: 'Ehitasin koos Alvar Laignaga laiema kaubanduse ja turuplatse käsitleva töö osana.',
    summary: 'Raamatuhai oli raamatuturuplatsi katse, mis kasvas välja lojaalsuse, kaubanduse ja turuplatside ümber tehtud tööst. Antud kirjutised kirjeldavad 2025. aasta käivitust ja hilisemat pausi sel kujul, nagu seda seal käsitleti.',
    context: ['Tiim alustas lojaalsusprogrammide ideest ning liikus seejärel kaubanduse ja turuplatside laiema suuna poole.', 'Avaldatud ülevaade kirjeldab turuplatsi praktilisi lisamise, saatmise ja tagastuse töövooge.', 'Sama ülevaade ütleb, et rahastuse viibimine tõi pausi ja tulevikku jäi veel tööd.'],
    contribution: ['Ehitasin turuplatsi suunda koos Alvar Laignaga.', 'Töötasin läbi kaubandustaristu projektiga seotud toote- ja äriküsimusi.', 'Hoidsin töö päris toimivas keskkonnas, mitte ainult slaidide tasandil.'],
    lesson: 'Turuplats ei ole valmis siis, kui kasutajaliides on nähtav. Raskem töö on toimingud, pakkumine, usaldus ja rahastus, mis panevad kogu süsteemi liikuma.',
    evidence: 'See ajalooline märge ei väida Raamatuhai praegust tegevust, täielikku automatiseeritust, kasutajakasvu, rahastust ega ärilisi tulemusi.',
  },
]

en.unshift({
  slug: 'perxify', number: '08', period: 'Beginning of 2024–2026', title: 'Perxify', shortTitle: 'Perxify',
  status: 'Commerce infrastructure · product-building chapter', role: 'Co-founder and CEO, alongside Alvar Laigna as CTO.',
  summary: 'A customer-led shift from loyalty programmes to API-first commerce infrastructure, brought into practical marketplace work through Raamatuhai.',
  context: [
    'Perxify began with a loyalty-programme question. Customer conversations repeatedly exposed a wider constraint: companies wanted usable commerce infrastructure, not another isolated reward mechanic. The product direction grew to cover catalogues, variants, listings, customer identity and the commercial work around transactions.',
    'The historical writing documents the challenge of keeping a platform coherent while prospective customers ask for different applications. Enterprise conversations are valuable evidence, but a lead or a promising discussion is not a completed implementation. That distinction shaped how we thought about the product core, modules and delivery boundaries.',
    'The relevant operating question was which capabilities belonged to shared infrastructure and which were an application-specific choice. A book marketplace made those choices tangible: listing identity, seller context, price, shipping, returns and the work of keeping information usable are no longer abstract architecture boxes.',
  ],
  contribution: [
    'My role combined company leadership, commercial discovery, product direction, business-model decisions and market-facing explanation. Alvar led the technical architecture and engineering. This was collaborative product building, not sole authorship of every technical component.',
    'We compared large upfront implementation fees with transaction-linked commercial models as customer conversations exposed financing and commitment constraints. The historical articles preserve those pricing experiments; they are not the rate card for my executive services or for OfferSignal.',
    'Raamatuhai provided a concrete marketplace application for the infrastructure. The work connected listing and customer flows with operations rather than treating a polished interface as a finished business. The supplied launch posts report 215 users, 1,077 listings and 20 sales after three weeks. Those are dated early-stage observations, not present-day platform scale.',
    'The 2025 AI-assisted frontend experiment also documents the role of preparation: strategic materials and months of product work preceded the rapid first interface. The useful lesson is how evidence, clear requirements, tools and human judgement work together - not that every production implementation takes one hour.',
    'The continuing agentic-commerce question is practical: can a buyer or authorised assistant identify the right product, obtain current conditions and complete the permitted next step? Data identity, access, commercial authority and operating maturity matter more than an AI label.',
  ],
  lesson: 'Start with the commercial job and keep shared infrastructure distinct from the application. A capability, a demonstration, a customer conversation and an operating result are different stages.',
  evidence: 'The project narrative draws on original Perxify articles and owner-supplied launch updates. Raamatuhai later paused in the marketplace form described in the supplied Facebook post; that does not imply all Perxify work stopped.',
  external: { label: 'Original Perxify writing', href: 'https://perxify.com/blog' },
})
et.unshift({
  slug: 'perxify', number: '08', period: '2024. aasta algus – 2026', title: 'Perxify', shortTitle: 'Perxify',
  status: 'Kaubandustaristu · toote ehitamise peatükk', role: 'Kaasasutaja ja tegevjuht; Alvar Laigna tehnoloogiajuht.',
  summary: 'Kliendivajadusest lähtuv liikumine lojaalsusprogrammidest API-põhise kaubandustaristuni, mida rakendasime Raamatuhai turuplatsis.',
  context: ['Perxify algas lojaalsusprogrammide küsimusest. Kliendivestlused tõid korduvalt välja laiema takistuse: vaja oli kasutatavat kaubandustaristut, mitte eraldiseisvat preemiamehhanismi. Suund laienes kataloogidele, variantidele, kuulutustele, kliendi identiteedile ja tehingute ümber olevale tööle.', 'Ajaloolised kirjutised näitavad keerukust, mis tekib, kui võimalikud kliendid soovivad samalt platvormilt eri rakendusi. Ettevõttevestlus annab väärtuslikku infot, aga müügivõimalus ei ole valmis juurutus. See eristus kujundas tootetuuma, mooduleid ja teostuse piire.', 'Oluline oli aru saada, millised võimekused kuuluvad ühisesse taristusse ning mis on rakenduspõhine valik. Raamatuturuplats tegi selle käegakatsutavaks: toote tunnus, müüja, hind, tarne, tagastused ja info ajakohasus ei ole enam abstraktsed kastid arhitektuuriskeemil.'],
  contribution: ['Minu roll sidus ettevõtte juhtimise, ärilise kliendiuuringu, tootesuuna, ärimudeli ning pakkumise selgitamise. Alvar juhtis tehnilist arhitektuuri ja arendust. See oli koostöine ehitamine, mitte iga tehnilise osa ainuisikuline loomine.', 'Võrdlesime suure ettemaksuga teostustasu ja tehingutega seotud ärimudeleid, sest kliendivestlused näitasid rahastuse ning pika kohustuse piiranguid. Vanad artiklid säilitavad need katsed; need ei ole tänaste juhtimisteenuste ega OfferSignali hinnakiri.', 'Raamatuhai andis taristule päris turuplatsi rakenduse. Töö sidus toodete lisamise ja kliendivood toimingutega, mitte ei võrdsustanud ilusat vaadet valmis äriga. Antud käivituspostitused kirjeldasid kolme nädala järel 215 kasutajat, 1077 kuulutust ja 20 müüki. Need on varased vaatlusandmed, mitte tänane platvormi maht.', '2025. aasta AI-abiga veebiliidese katse näitab ettevalmistuse tähtsust: kiirele esimesele vaatele eelnesid strateegilised materjalid ja kuud tootetööd. Õppetund on selgete nõuete, tööriistade ning inimese otsustusvõime koostöö, mitte lubadus teha iga juurutus tunniga.', 'Agentkaubanduse küsimus on praktiline: kas ostja või volitatud assistent suudab leida õige toote, saada kehtivad tingimused ja teha lubatud järgmise sammu? Info identiteet, ligipääs, äriline õigus ja toimimise küpsus loevad rohkem kui AI silt.'],
  lesson: 'Alusta ärilisest tööst ja erista ühist taristut rakendusest. Võimekus, demonstratsioon, kliendivestlus ning päriselt toimiv tulemus on eri etapid.',
  evidence: 'Ülevaade põhineb algsetel Perxify artiklitel ning antud käivituspostitustel. Raamatuhai turuplatsi kirjeldatud kuju pandi hiljem pausile; sellest ei järeldu, et kogu Perxify töö lõppes.',
  external: { label: 'Algne Perxify blogi', href: 'https://perxify.com/blog' },
})
const springEn = en.find(p => p.slug === 'springrise')!
Object.assign(springEn, {period:'2019–2022 · core documented agency work',status:'Historical agency delivery',summary:'Commercial strategy, technical communication and hands-on execution for industrial engineering, automation and established B2B businesses.',context:[
  'Springrise connected commercial strategy with the work needed to make a complex offer understandable and actionable. The agency worked across buyer research, positioning, service architecture, technical editorial programmes, website coordination and continuing acquisition operations.',
  'The client work included Tech Group, Krakul, Flowit, AIToldYou, Worksup, Ender Turing, Monestro, Punk Finance and Taiga Concept, among other engagements. These are agency relationships documented in the supplied archive - not claims that I personally performed every activity or engineered the clients’ products.',
  'The recurring problem was not a lack of technical capability. It was making that capability legible to the buyer: who the service helps, how collaboration works, which proof matters and what happens after an enquiry. That required technical input from clients, coordinated editorial review and work with design/development specialists.',
],contribution:[
  'As founder and managing partner, I connected commercial decisions to delivery and helped coordinate the agency’s work. The archival record distinguishes team delivery, client technical input and external specialists; the resulting programme is collective work.',
  'For Tech Group, the work separated machine building from factory automation, developed bilingual service and process content, and coordinated copy, design and publication. The website is reported published in October 2020. Technical articles addressed bespoke machine building, automation, outsourcing and intellectual-property questions; recruitment pages and continuing search/reporting extended the work beyond launch.',
  'For Krakul, the agency helped present embedded engineering to product managers and technical buyers. Service positioning and website architecture were connected to technical articles, customer-story development, team narratives, search and launch QA. Industrial and laboratory applications required accurate explanation of engineering choices without claiming the agency had performed the engineering.',
  'Flowit work linked automation-service clarity, educational RPA content, multilingual communication, measurement and recurring search acquisition. Related AIToldYou work sharpened the explanation of predictive sales and logistics functionality. The useful distinction was between buying an automation tool and giving a real workflow an operating owner.',
  'Worksup added event-software content, conference-planning education and CRM/onboarding work. Monestro and Punk Finance provided a different kind of complexity: multilingual application journeys, measurement, registration versus activation, onboarding communication and product-friction diagnosis. Client-specific campaign, financial and customer figures are intentionally not reproduced.',
  'The handoffs between stages mattered: who supplies technical facts, who approves a claim, who coordinates the developer, what is counted as an enquiry and who follows it up. Strategy was valuable when it translated into an owned sequence of decisions and work rather than another disconnected presentation.',
],lesson:'A technically strong business needs buyer-readable offers, proof and an enquiry path that the team can operate. The work connects commercial judgement to implementation, measurement and continuing responsibility.',evidence:'Named agency scope and launch milestones are drawn from the owner-cleared Springrise archive. Client-specific performance, financial and customer data remain private.'})
const springEt = et.find(p => p.slug === 'springrise')!
Object.assign(springEt,{period:'2019–2022 · peamine dokumenteeritud agentuuritöö',status:'Ajalooline agentuuritöö',summary:'Äristrateegia, tehniline kommunikatsioon ja praktiline teostus tööstus-, automaatika- ning tegutsevatele B2B ettevõtetele.',context:['Springrise sidus äristrateegia tööga, mis teeb keeruka pakkumise ostjale arusaadavaks ja kasutatavaks. Agentuuritöö hõlmas ostjauuringut, positsioneerimist, teenusearhitektuuri, tehnilisi sisuprogramme, veebiteostuse koordineerimist ja järjepidevat kliendihankimist.', 'Klientide seas olid Tech Group, Krakul, Flowit, AIToldYou, Worksup, Ender Turing, Monestro, Punk Finance ja Taiga Concept. Need on arhiivis dokumenteeritud agentuurisuhted, mitte väide, et tegin isiklikult iga tegevuse või klientide inseneritöö.', 'Probleem ei olnud enamasti tehnilise võimekuse puudumine. Vaja oli selgitada ostjale, kellele teenus sobib, kuidas koostöö käib, milline tõend loeb ja mis juhtub päringu järel. Selleks tuli siduda klientide tehniline sisend, sisuline ülevaatus ning disaini- ja arendusspetsialistid.'],contribution:['Asutaja ja juhtivpartnerina sidusin ärilised otsused teostusega ning aitasin agentuuritööd koordineerida. Arhiiv eristab tiimi teostust, kliendi tehnilist sisendit ja väliseid spetsialiste; see on koostöö tulemus.', 'Tech Groupi puhul eristasime masinaehituse ning tehaste automatiseerimise pakkumise, töötasime kakskeelse teenuse- ja protsessisisuga ning koordineerisime teksti, disaini ja avaldamist. Veebilehe avaldamine on kirjeldatud 2020. aasta oktoobris. Tehnilised lood käsitlesid eritellimuslikku masinaehitust, automatiseerimist, allhanget ja intellektuaalomandi küsimusi. Värbamislehed ning jätkuv otsingu- ja aruandlustöö ulatusid käivitusest kaugemale.', 'Krakuli puhul aitas agentuur selgitada sardsüsteemide arendust tootejuhtidele ja tehnilistele ostjatele. Teenuste positsioneerimine ning veebiarhitektuur seoti tehniliste lugude, kliendijuhtumite, tiimilugude, otsingu ja avaldamiskontrolliga. Tööstus- ja laborirakenduste selgitamine vajas tehnilist täpsust, kuid inseneritöö jäi kliendile.', 'Flowiti töö sidus automatiseerimisteenuste selguse, RPA õppesisu, mitmekeelse kommunikatsiooni, mõõtmise ja järjepideva otsingureklaami. AIToldYou juures teravdasime ennustava müügi ja logistika selgitust. Oluline oli eristada tööriista ostmist päris töövoole vastutaja andmisest.', 'Worksup lisas üritustarkvara sisu, konverentsikorralduse õppematerjali ja CRM-i ning kasutuselevõtu töö. Monestro ja Punk Finance tõid teistsuguse keerukuse: mitmekeelsed taotlusteekonnad, mõõtmine, registreerimise ning aktiivse kasutaja eristus ja tootetakistuste leidmine. Kliendipõhiseid kampaania-, finants- ega kasutajaandmeid siin ei avaldata.', 'Etappide üleandmine luges: kes annab tehnilised faktid, kinnitab väite, koordineerib arendajat, määrab päringu tähenduse ja teeb järeltegevuse? Strateegia muutus kasulikuks siis, kui sellest sai vastutajatega otsuste ning tööde jada, mitte eraldiseisev esitlus.'],lesson:'Tehniliselt tugev ettevõte vajab ostjale arusaadavat pakkumist, tõendeid ja toimivat päringuteekonda. Töö seob ärilised otsused teostuse, mõõtmise ning jätkuva vastutusega.',evidence:'Nimelised agentuuritööd ja avaldamisetapid põhinevad omaniku loal kasutatud Springrise arhiivil. Kliendipõhised tulemused, finantsid ja kasutajaandmed jäävad privaatseks.'})
for (const list of [en, et]) {
  list.find(p => p.slug === 'bananaconf')!.period = '2023–2025'
  const ship = list.find(p => p.slug === 'shipitwise')!
  ship.status = list === en ? 'Historical logistics venture · acquired by Speys' : 'Ajalooline logistikaettevõte · Speysi omandatud'
}
export const projectsByLocale: Record<Locale, Project[]> = { en, et }

export function getProject(locale: Locale, slug: string) {
  return projectsByLocale[locale].find((project) => project.slug === slug)
}
