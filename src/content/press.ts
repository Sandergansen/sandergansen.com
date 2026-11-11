/**
 * Source boundary: pasted_content_3.txt supplies the initial26entries; the owner
 * supplied the additional Delfi title, URL and 1July2016date on5November2026.
 * Publisher labels are inferred from those URL hostnames, not independently verified.
 * ISO dates are only a mechanical conversion of the supplied list dates; never use
 * URL paths to replace them. No access status, summaries or journalist bylines inferred.
 * Only two explicit Sander bylines are confirmed by pasted_content_4.txt:
 * Tööstusuudised (lines 33–35) and Äripäev (lines 205–209).
 */
export type PressItem = {
  title: string
  url: string
  publisher: string
  domain: string
  date: string
  dateISO: string
  author?: 'Sander Gansen'
}

export const pressOverviewModified = '2026-11-05'

export const pressItems: readonly PressItem[] = [
  {
    "title": "Sander Gansen: Hea Eesti toode ei leia ostjat ise üles",
    "url": "https://www.bestmarketing.ee/arvamused/2026/11/02/sander-gansen-hea-eesti-toode-ei-leia-ostjat-ise-ules",
    "publisher": "Best Marketing",
    "domain": "bestmarketing.ee",
    "date": "08.11.2026",
    "dateISO": "2026-11-08",
    "author": "Sander Gansen"
  },
  {
    "title": "Sander Gansen: tehisaru võtab töö ära inimestelt, kes on ämbrid lekkiva katuse all",
    "url": "https://arileht.delfi.ee/artikkel/120621369/sander-gansen-tehisaru-votab-too-ara-inimestelt-kes-on-ambrid-lekkiva-katuse-all",
    "publisher": "Delfi Ärileht",
    "domain": "arileht.delfi.ee",
    "date": "30.10.2026",
    "dateISO": "2026-10-30",
    "author": "Sander Gansen"
  },
  {
    "title": "SANDER GANSEN ⟩ AI tõmbas koondamissae käima. Valitsuses peaks juba punane häiretuli vilkuma",
    "url": "https://arvamus.postimees.ee/8574384/sander-gansen-ai-tombas-koondamissae-kaima-valitsuses-peaks-juba-punane-hairetuli-vilkuma",
    "publisher": "Postimees",
    "domain": "arvamus.postimees.ee",
    "date": "30.10.2026",
    "dateISO": "2026-10-30",
    "author": "Sander Gansen"
  },
  {
    "title": "Sander Gansen tehisarust: idusektoris on majanduslik mõju väga otsene",
    "url": "https://www.aripaev.ee/arvamused/2026/05/13/sander-gansen-tehisarust-idusektoris-on-majanduslik-moju-vaga-otsene",
    "publisher": "Äripäev",
    "domain": "aripaev.ee",
    "date": "13.05.2026",
    "dateISO": "2026-05-13",
    "author": "Sander Gansen"
  },
  {
    "title": "Sander Gansen: Eesti ei tule enam maailmas esile, mis vähendab investorite huvi",
    "url": "https://www.aritehnoloogia.ee/arvamused/2025/05/16/sander-gansen-eesti-ei-tule-enam-maailmas-esile-mis-vahendab-investorite-huvi",
    "publisher": "Äritehnoloogia",
    "domain": "aritehnoloogia.ee",
    "date": "17.05.2025",
    "dateISO": "2025-05-17",
    "author": "Sander Gansen"
  },
  {
    "title": "Asutaja: Eestis pole ühtegi pre-revenue investorit, inglid on päriselt turult pühitud",
    "url": "https://www.aritehnoloogia.ee/uudised/2025/05/12/asutaja-eestis-pole-uhtegi-pre-revenue-investorit-inglid-on-pariselt-turult-puhitud",
    "publisher": "Äritehnoloogia",
    "domain": "aritehnoloogia.ee",
    "date": "13.05.2025",
    "dateISO": "2025-05-13",
    "author": "Sander Gansen"
  },
  {
    "title": "Idusektor: seemnerahastust turul enam pole, riskikapitalist on “risk” kadumas",
    "url": "https://www.aritehnoloogia.ee/uudised/2025/04/22/idusektor-seemnerahastust-turul-enam-pole-riskikapitalist-on-risk-kadumas",
    "publisher": "Äritehnoloogia",
    "domain": "aritehnoloogia.ee",
    "date": "22.04.2025",
    "dateISO": "2025-04-22"
  },
  {
    "title": "“Eluaegse ettevõtja” Sander Ganseni uus projekt keskendub ettevõtete kliendisuhetele",
    "url": "https://geeniusdigipro.delfi.ee/artikkel/120472223/eluaegse-ettevotja-sander-ganseni-uus-projekt-keskendub-ettevotete-kliendisuhetele",
    "publisher": "Geenius DigiPRO",
    "domain": "geeniusdigipro.delfi.ee",
    "date": "16.09.2024",
    "dateISO": "2024-09-16"
  },
  {
    "title": "Sander Gansen: vähem sotsiaalseid toetusi, rohkem tuge turundusele",
    "url": "https://www.aripaev.ee/arvamused/2024/08/13/sander-gansen-vahem-sotsiaalseid-toetusi-rohkem-tuge-turundusele",
    "publisher": "Äripäev",
    "domain": "aripaev.ee",
    "date": "13.08.2024",
    "dateISO": "2024-08-13",
    "author": "Sander Gansen"
  },
  {
    "title": "Kuidas virtuaalne ahvipilt tegi ettevõtja Sander Ganseni miljonäriks",
    "url": "https://www.tv3.ee/3ee-saated/ausalt-rahast/kuidas-virtuaalne-ahvipilt-tegi-ettevotja-sander-ganseni-miljonariks/",
    "publisher": "TV3",
    "domain": "tv3.ee",
    "date": "25.04.2024",
    "dateISO": "2024-04-25"
  },
  {
    "title": "Veskimeistri ja Ganseni plokiahela projekt jooksis õhust tühjaks",
    "url": "https://geeniusdigipro.delfi.ee/artikkel/120473331/veskimeistri-ja-ganseni-plokiahela-projekt-jooksis-ohust-tuhjaks",
    "publisher": "Geenius DigiPRO",
    "domain": "geeniusdigipro.delfi.ee",
    "date": "14.07.2023",
    "dateISO": "2023-07-14"
  },
  {
    "title": "NFTs aren't dying or dead, but stop talking about them, says Sander Gansen",
    "url": "https://hackernoon.com/nfts-arent-dying-or-dead-but-stop-talking-about-them-says-sander-gansen",
    "publisher": "HackerNoon",
    "domain": "hackernoon.com",
    "date": "22.05.2023",
    "dateISO": "2023-05-22"
  },
  {
    "title": "Sander Gansen: vähem toetusi, rohkem ettevõtlusvabadust",
    "url": "https://www.aritehnoloogia.ee/arvamused/2022/12/15/sander-gansen-vahem-toetusi-rohkem-ettevotlusvabadust",
    "publisher": "Äritehnoloogia",
    "domain": "aritehnoloogia.ee",
    "date": "15.12.2022",
    "dateISO": "2022-12-15",
    "author": "Sander Gansen"
  },
  {
    "title": "Sander Gansen: tehnoloogiasektoris hakkab pilt jälle muutuma",
    "url": "https://www.aripaev.ee/arvamused/2022/12/14/sander-gansen-tehnoloogiasektoris-hakkab-pilt-jalle-muutuma",
    "publisher": "Äripäev",
    "domain": "aripaev.ee",
    "date": "14.12.2022",
    "dateISO": "2022-12-14",
    "author": "Sander Gansen"
  },
  {
    "title": "Krüptoekspert paljastab NFT-petuskeemid",
    "url": "https://www.aritehnoloogia.ee/arvamused/2022/08/29/kruptoekspert-paljastab-nft-petuskeemid",
    "publisher": "Äritehnoloogia",
    "domain": "aritehnoloogia.ee",
    "date": "29.08.2022",
    "dateISO": "2022-08-29",
    "author": "Sander Gansen"
  },
  {
    "title": "23.02 Restart: Plokiahel NFT logistika misasi?",
    "url": "https://geenius.delfi.ee/artikkel/120535500/2302-restart-plokiahel-nft-logistika-misasi",
    "publisher": "Geenius",
    "domain": "geenius.delfi.ee",
    "date": "23.03.2022",
    "dateISO": "2022-03-23"
  },
  {
    "title": "Veskimeister ja Gansen ehitavad moodsat idu, mis ei olegi nagu päriselt ettevõte",
    "url": "https://geeniusdigipro.delfi.ee/artikkel/120535453/veskimeister-ja-gansen-ehitavad-moodsat-idu-mis-ei-olegi-nagu-pariselt-ettevote",
    "publisher": "Geenius DigiPRO",
    "domain": "geeniusdigipro.delfi.ee",
    "date": "07.03.2022",
    "dateISO": "2022-03-07"
  },
  {
    "title": "Shipitwise ei pruugi tegevust lõpetada: pakkumisi tuleb uksest ja aknast",
    "url": "https://geenius.delfi.ee/artikkel/120511434/shipitwise-ei-pruugi-tegevust-lopetada-pakkumisi-tuleb-uksest-ja-aknast",
    "publisher": "Geenius",
    "domain": "geenius.delfi.ee",
    "date": "09.07.2019",
    "dateISO": "2019-07-09"
  },
  {
    "title": "Eesti ettevõtjad ei oska ehitada maailma ulatuvaid brände",
    "url": "https://www.toostusuudised.ee/uudised/2018/11/06/eesti-ettevotjad-ei-oska-ehitada-maailma-ulatuvaid-brande",
    "publisher": "Tööstusuudised",
    "domain": "toostusuudised.ee",
    "date": "06.11.2018",
    "dateISO": "2018-11-06",
    "author": "Sander Gansen"
  },
  {
    "title": "Robotex –  Estonian robotics education company  –  expanded to 15 countries, in less than a year",
    "url": "https://www.koda.ee/en/news/robotex-estonian-robotics-education-company-expanded-15-countries-less-year",
    "publisher": "Koda",
    "domain": "koda.ee",
    "date": "24.10.2018",
    "dateISO": "2018-10-24"
  },
  {
    "title": "e-Talks: Sander Gansen on Robotex",
    "url": "https://e-estonia.com/e-talks-sander-gansen-on-robotex/",
    "publisher": "e-Estonia",
    "domain": "e-estonia.com",
    "date": "29.08.2018",
    "dateISO": "2018-08-29"
  },
  {
    "title": "Sander Gansen: planeedi suurimast robootikafestivalist uue ökosüsteemini",
    "url": "https://edasi.org/25060/sander-gansen-planeedi-suurimast-robootikafestivalist-uue-okosusteemini/",
    "publisher": "Edasi",
    "domain": "edasi.org",
    "date": "24.05.2018",
    "dateISO": "2018-05-24"
  },
  {
    "title": "Podcast BUUM: kuidas robotid muudavad ärimudeleid & tööturgu. Robootikasündmus Robotex",
    "url": "https://edasi.org/17065/podcast-buum-kuidas-muudavad-robotid-arimudeleid-tooturgu-robootikasundmus-robotex/",
    "publisher": "Edasi",
    "domain": "edasi.org",
    "date": "18.11.2017",
    "dateISO": "2017-11-18"
  },
  {
    "title": "Sander Gansen: kõige olulisem ressurss on julgus",
    "url": "https://www.veebimajutus.ee/blogi/sander-gansen-koige-olulisem-ressurss-on-julgus",
    "publisher": "Veebimajutus",
    "domain": "veebimajutus.ee",
    "date": "10.04.2017",
    "dateISO": "2017-04-10"
  },
  {
    "title": "Sander Gansen: sahtlisse kirjutatud äriideest on sama palju kasu kui nürist noast",
    "url": "https://edasi.org/3195/sander-gansen-sahtlisse-kirjutatud-ariideest-on-sama-palju-kasu-kui-nurist-noast/",
    "publisher": "Edasi",
    "domain": "edasi.org",
    "date": "21.11.2016",
    "dateISO": "2016-11-21"
  },
  {
    "title": "Draper, Singularity jt. Eestlased tikuvad ebatavalistesse „ülikoolidesse”",
    "url": "https://www.delfi.ee/artikkel/74948323/draper-singularity-jt-eestlased-tikuvad-ebatavalistesse-ulikoolidesse",
    "publisher": "Delfi",
    "domain": "delfi.ee",
    "date": "01.07.2016",
    "dateISO": "2016-07-01"
  },
  {
    "title": "Jagamismajanduse rongi on võimatu peatada",
    "url": "https://www.aripaev.ee/arvamused/2016/05/05/sander-gansen-jagamismajanduse-rongi-on-voimatu-peatada",
    "publisher": "Äripäev",
    "domain": "aripaev.ee",
    "date": "05.05.2016",
    "dateISO": "2016-05-05",
    "author": "Sander Gansen"
  },
  {
    "title": "Sander Gansen: me ei peaks süüdistama ainult Pärnu linna",
    "url": "https://parnu.postimees.ee/2095766/sander-gansen-me-ei-peaks-suudistama-ainult-parnu-linna",
    "publisher": "Pärnu Postimees",
    "domain": "parnu.postimees.ee",
    "date": "03.10.2013",
    "dateISO": "2013-10-03"
  }
]

export const pressYears = [...new Set(pressItems.map(item => item.dateISO.slice(0, 4)))]
