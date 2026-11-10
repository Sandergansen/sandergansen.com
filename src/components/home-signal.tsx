import Link from 'next/link'
import { offerSignalCopy } from '@/content/offersignal'
import { pathFor, type Locale } from '@/content/site'
import styles from './home-polish.module.css'

export function HomeSignal({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  const c = offerSignalCopy[locale]
  return <section id="offersignal" className="section section--navy" aria-labelledby="home-signal-title">
    <div className="container signal-feature">
      <div>
        <p className="eyebrow">OfferSignal / {en ? 'Agentic commerce' : 'Agentkaubandus'}</p>
        <h2 id="home-signal-title">{en ? <>Your next buyer<br />may arrive with <em>an agent.</em></> : <>Sinu järgmine ostja<br />võib tulla <em>agendiga.</em></>}</h2>
        <p>{en
          ? 'Your business already has a real offer. Let’s make the information behind it reusable, easier to find and useful to buyers and their agents. For executives of manufacturers, technical distributors and B2B/B2B2C businesses.'
          : 'Sinu ettevõttel on päris pakkumine. Teeme selle taga oleva info korduskasutatavaks, lihtsamini leitavaks ning ostjale ja tema agendile kasulikuks. Tootmisettevõtete, tehniliste edasimüüjate ning B2B- ja B2B2C-ettevõtete juhtidele.'}</p>
        <Link className="button button--light" href={pathFor(locale, '/offersignal')}>{en ? 'See how OfferSignal works' : 'Vaata, kuidas OfferSignal töötab'}</Link>
      </div>
      <div className={styles.signalPreview}>
        <p className="eyebrow">{en ? 'Four steps. Useful value after each.' : 'Neli etappi. Igaühel oma väärtus.'}</p>
        <ol className={styles.signalSteps}>
          {c.layers.map((stage, index) => <li key={stage.id}><span aria-hidden="true">0{index + 1}</span><Link href={pathFor(locale, `/offersignal#${stage.id}`)}>{stage.shortTitle} <span aria-hidden="true"></span></Link></li>)}
        </ol>
        <p className={styles.signalNote}>{en
          ? 'We work alongside your team. Use each result and decide whether to continue. All four are recommended. Production rollout after pilot acceptance, maintenance after the rollout’s proposed 30-day follow-up and further development are possible by separate agreement.'
          : 'Töötame sinu tiimi kõrval. Kasuta iga etapi tulemust ja otsusta, kas jätkata. Soovitame kõiki nelja. Juurutus pärast piloodi vastuvõttu, hooldus pärast juurutuse kavandatud 30-päevast järelseiret ja edasiarendus on võimalikud eraldi kokkuleppel.'}</p>
      </div>
    </div>
  </section>
}
