'use client'
import Link from 'next/link'
import { useState } from 'react'
import { pathFor, type Locale } from '@/content/site'
import { RESEARCH_PAGE_SIZE, researchPageCount, researchPagePath } from '@/content/research-pagination'
import type { WritingPost } from '@/lib/writing'
import styles from './research.module.css'
type Item = Pick<WritingPost, 'slug' | 'title' | 'summary' | 'dateLabel' | 'tags' | 'readingTime' | 'image' | 'imageAlt' | 'imageDarkBackground' | 'caseId' | 'bodyLanguage'>
export function ResearchLibrary({ items, locale, page = 1 }: { items: Item[]; locale: Locale; page?: number }) {
  const en = locale === 'en'
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('')
  const [resultPage, setResultPage] = useState(1)
  const topics = [...new Set(items.flatMap(item => item.tags))].sort()
  const selected = items.filter(item => (!topic || item.tags.includes(topic)) && `${item.caseId || ''} ${item.title} ${item.summary} ${item.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase()))
  const filtering = Boolean(query || topic)
  const pages = researchPageCount(selected.length)
  const current = Math.min(pages, filtering ? resultPage : page)
  const offset = (current - 1) * RESEARCH_PAGE_SIZE
  const visible = selected.slice(offset, offset + RESEARCH_PAGE_SIZE)
  const href = (number: number) => `${pathFor(locale, researchPagePath(number))}/#library`
  const switchResultPage = (number: number) => { setResultPage(number); document.getElementById('library')?.scrollIntoView({ block: 'start' }) }
  return <>
    <div id="library" className={styles.controls}>
      <label>{en ? 'Search all research' : 'Otsi kõiki uurimusi'}<input type="search" value={query} onChange={event => { setQuery(event.target.value); setResultPage(1) }} placeholder={en ? 'Company, case ID, topic…' : 'Ettevõte, juhtumi ID, teema…'} /></label>
      <label>{en ? 'Topic' : 'Teema'}<select value={topic} onChange={event => { setTopic(event.target.value); setResultPage(1) }}><option value="">{en ? 'All topics' : 'Kõik teemad'}</option>{topics.map(tag => <option key={tag}>{tag}</option>)}</select></label>
    </div>
    <p role="status" className={styles.status}>{selected.length} {en ? 'articles' : 'artiklit'}{selected.length ? ` · ${en ? 'Showing' : 'Kuvatakse'} ${offset + 1}–${Math.min(offset + RESEARCH_PAGE_SIZE, selected.length)} · ${en ? 'Page' : 'Leht'} ${current}/${pages}` : ''}</p>
    <div className={styles.grid} data-research-grid>
      {visible.map(item => <Link className={styles.card} key={item.slug} href={pathFor(locale, `/research/${item.slug}`)}>
        <div className={`${styles.art}${item.imageDarkBackground ? ` ${styles.dark}` : ''}`}>{item.image ? <img src={item.image} alt={item.imageAlt || ''} loading="lazy" width={800} height={450} /> : <span className={styles.badge}>{en ? 'Research' : 'Uurimus'}</span>}</div>
        <div className={styles.copy}><p className="meta">{item.dateLabel} · {item.readingTime}{locale === 'et' && item.bodyLanguage === 'en' ? ' · EN' : ''}</p><h2>{item.title}</h2><p>{item.summary}</p><div className={styles.tags}>{item.tags.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}</div><span className="text-link">{en ? 'Read research' : 'Loe uurimust'}</span></div>
      </Link>)}
    </div>
    {!selected.length ? <p className={styles.notice}>{en ? 'No matches. Try another company or topic.' : 'Vasteid ei leitud. Proovi teist ettevõtet või teemat.'}</p> : null}
    {pages > 1 ? <nav className={styles.pagination} aria-label={en ? 'Research pagination' : 'Uurimuste leheküljed'}>
      {filtering ? <button disabled={current === 1} type="button" onClick={() => switchResultPage(current - 1)}>{en ? 'Previous' : 'Eelmine'}</button> : current > 1 ? <Link rel="prev" href={href(current - 1)}>{en ? 'Previous' : 'Eelmine'}</Link> : <span aria-disabled="true">{en ? 'Previous' : 'Eelmine'}</span>}
      {Array.from({ length: pages }, (_, index) => index + 1).map(number => number === current ? <span key={number} aria-current="page">{number}</span> : filtering ? <button key={number} type="button" onClick={() => switchResultPage(number)} aria-label={`${en ? 'Page' : 'Leht'} ${number}`}>{number}</button> : <Link key={number} href={href(number)} aria-label={`${en ? 'Page' : 'Leht'} ${number}`}>{number}</Link>)}
      {filtering ? <button disabled={current === pages} type="button" onClick={() => switchResultPage(current + 1)}>{en ? 'Next' : 'Järgmine'}</button> : current < pages ? <Link rel="next" href={href(current + 1)}>{en ? 'Next' : 'Järgmine'}</Link> : <span aria-disabled="true">{en ? 'Next' : 'Järgmine'}</span>}
    </nav> : null}
  </>
}
