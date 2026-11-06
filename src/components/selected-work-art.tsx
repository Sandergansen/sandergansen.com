import { ProjectArt } from '@/components/project-art'
import type { Locale } from '@/content/site'

export function SelectedWorkArt({ slug, title, index, locale }: {
  slug: string
  title: string
  index: number
  locale: Locale
}) {
  const en = locale === 'en'
  if (slug !== 'springrise' && slug !== 'bananaconf') {
    return <ProjectArt slug={slug} title={title} index={index} locale={locale} />
  }
  return <div className={`project-art project-art--${slug}`} aria-hidden="true">
    <span className="project-art-index">0{index + 1} / {en ? 'FIELD NOTES' : 'TÖÖMÄRKMED'}</span>
    <strong className="project-art-name">{slug === 'springrise' ? 'Springrise.' : 'BananaConf'}
      <span>{slug === 'springrise' ? en ? ' / hands-on leadership' : ' / praktiline juhtimine' : ' / 2022–2025'}</span>
    </strong>
    <div className="project-art-stat">
      <b>{slug === 'springrise' ? '20+' : '600'}</b>
      <span>{slug === 'springrise' ? en ? 'companies · tech, finance & more' : 'ettevõtet · tehnoloogia, rahandus ja muu' : en ? 'attendees · BananaConf 2024' : 'osalejat · BananaConf 2024'}</span>
    </div>
    <div className="project-art-bottom">{slug === 'springrise'
      ? en ? 'INTERIM CMO → TEAM LEAD → DELIVERY' : 'AJUTINE TURUNDUSJUHT → TIIM → TEOSTUS'
      : en ? '2024 / 3 DAYS · 5 STAGES · 139 SPEAKERS' : '2024 / 3 PÄEVA · 5 LAVA · 139 ESINEJAT'}</div>
  </div>
}
