import assets from '@/content/selected-work-logos.json'
import type { Locale } from '@/content/site'
import styles from './selected-work.module.css'

type Logo = { src: string; alt: string; width: number; height: number }
const logos: Record<string, Logo> = assets

function Mark({ name }: { name: string }) {
  const logo = logos[name]
  if (!logo) return null
  return <span className={`${styles.logoPlaque} ${name === 'shipitwise' || name === 'speys' ? styles.logoDark : ''}`}>
    <img src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} />
  </span>
}

export function SelectedWorkLogo({ slug, locale, compact = false }: {
  slug: string
  locale: Locale
  compact?: boolean
}) {
  const en = locale === 'en'
  return <div className={`${styles.logoGroup} ${compact ? styles.logoCompact : ''}`}>
    <Mark name={slug} />
    {!compact && slug === 'shipitwise' ? <div className={styles.relatedLogo}>
      <span>{en ? 'Acquired by' : 'Ettevõtte omandas'}</span><Mark name="speys" />
    </div> : null}
    {!compact && slug === 'wof-labs' ? <div className={styles.relatedLogo}>
      <span>{en ? 'A project we built' : 'Meie ehitatud projekt'}</span><Mark name="supplain" />
    </div> : null}
  </div>
}
