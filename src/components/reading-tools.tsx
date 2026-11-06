'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { Locale } from '@/content/site'
import type { WritingPost } from '@/lib/writing'
import { writingPagePath } from '@/content/writing-pagination'
import paginationStyles from './writing-pagination.module.css'

export function ReadingProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let pending = false
    const update = () => {
      if (pending) return
      pending = true
      window.requestAnimationFrame(() => {
        const article = document.getElementById('article-body')
        if (article) {
          const top = article.getBoundingClientRect().top + window.scrollY
          const range = Math.max(1, article.offsetHeight - window.innerHeight / 2)
          setProgress(Math.min(100, Math.max(0, (window.scrollY - top + 150) / range * 100)))
        }
        pending = false
      })
    }
    window.addEventListener('scroll', update, { passive: true }); update()
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <div className="reading-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
}

export function ShareArticle({ url, title, locale }: { url: string; title: string; locale: Locale }) {
  const [copied, setCopied] = useState(false)
  return <div className="share-links">
    <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">LinkedIn</a>
    <a href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`}>{locale === 'en' ? 'Email' : 'E-post'}</a>
    <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(url); setCopied(true) } catch { window.prompt(locale === 'en' ? 'Copy link' : 'Kopeeri link', url) } }}>{copied ? locale === 'en' ? 'Link copied' : 'Link kopeeritud' : locale === 'en' ? 'Copy link' : 'Kopeeri link'}</button>
    <span className="sr-only" role="status">{copied ? locale === 'en' ? 'Article link copied.' : 'Artikli link kopeeritud.' : ''}</span>
  </div>
}

type LibraryItem = Pick<WritingPost, 'slug' | 'title' | 'summary' | 'tags' | 'dateLabel' | 'readingTime' | 'image' | 'imageAlt' | 'historical' | 'bodyLanguage'> & { href: string }
export function ArticleLibrary({ items, locale, page = 1, pageSize }: { items: LibraryItem[]; locale: Locale; page?: number; pageSize?: number }) {
  const [query, setQuery] = useState(''); const [tag, setTag] = useState('')
  const [filterPage, setFilterPage] = useState(1)
  const tags = [...new Set(items.flatMap(p => p.tags))].sort()
  const filtered = items.filter(p => (!tag || p.tags.includes(tag)) && `${p.title} ${p.summary} ${p.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase()))
  const filtering = Boolean(query || tag)
  const size = pageSize ?? Math.max(1, items.length)
  const totalPages = Math.max(1, Math.ceil(filtered.length / size))
  const currentPage = Math.min(totalPages, filtering ? filterPage : page)
  const start = (currentPage - 1) * size
  const visible = pageSize ? filtered.slice(start, start + size) : filtered
  const pageHref = (number: number) => `${locale === 'et' ? '/et' : ''}${writingPagePath(number)}/#library`
  const changeFilterPage = (number: number) => {
    setFilterPage(number)
    document.getElementById('library')?.scrollIntoView({ block: 'start' })
  }
  return <>
    <div className="library-controls" id="library"><label>{locale === 'en' ? 'Search the library' : 'Otsi lugusid'}<input type="search" value={query} onChange={e => { setQuery(e.target.value); setFilterPage(1) }} placeholder={locale === 'en' ? 'Agentic commerce, leadership, AI…' : 'Agentkaubandus, juhtimine, AI…'} /></label><label>{locale === 'en' ? 'Topic' : 'Teema'}<select value={tag} onChange={e => { setTag(e.target.value); setFilterPage(1) }}><option value="">{locale === 'en' ? 'All topics' : 'Kõik teemad'}</option>{tags.map(t => <option key={t}>{t}</option>)}</select></label></div>
    <p className="library-count" aria-live="polite">{filtered.length} {locale === 'en' ? 'articles' : 'artiklit'}{pageSize && filtered.length ? ` · ${locale === 'en' ? 'Showing' : 'Kuvatakse'} ${start + 1}–${Math.min(start + size, filtered.length)} · ${locale === 'en' ? 'Page' : 'Leht'} ${currentPage}/${totalPages}` : ''}</p>
    <div className={`article-grid ${paginationStyles.libraryGrid}`}>{visible.map((post, index) => <Link key={post.href} href={post.href} className={`article-card ${index === 0 && currentPage === 1 && !query && !tag ? 'article-card--featured' : ''}`}>
      {post.image ? <div className="article-card-image"><img src={post.image} alt={post.imageAlt || ''} width={800} height={500} loading="lazy" /></div> : <div className="article-card-art" aria-hidden="true"><span>{post.tags[0] ?? 'Ideas'}</span><span></span></div>}
      <div className="article-card-copy"><p className="meta">{post.dateLabel} · {post.readingTime}</p><h2>{post.title}</h2><p>{post.summary}</p><div className="tags">{post.tags.slice(0, 3).map(t => <span key={t}>{t}</span>)}</div><span className="text-link">{locale === 'en' ? 'Read article' : 'Loe artiklit'}{locale === 'et' && post.bodyLanguage === 'en' ? ' · EN' : ''}</span></div>
    </Link>)}</div>
    {pageSize && totalPages > 1 ? <nav className={paginationStyles.pagination} aria-label={locale === 'en' ? 'Writing pagination' : 'Kirjutiste leheküljed'}>
      {filtering ? <button type="button" disabled={currentPage === 1} onClick={() => changeFilterPage(currentPage - 1)}>{locale === 'en' ? 'Previous' : 'Eelmine'}</button> : currentPage > 1 ? <Link href={pageHref(currentPage - 1)} rel="prev">{locale === 'en' ? 'Previous' : 'Eelmine'}</Link> : <span aria-disabled="true">{locale === 'en' ? 'Previous' : 'Eelmine'}</span>}
      {Array.from({ length: totalPages }, (_, index) => index + 1).map(number => number === currentPage ? <span key={number} aria-current="page" aria-label={`${locale === 'en' ? 'Page' : 'Leht'} ${number}`}>{number}</span> : filtering ? <button key={number} type="button" aria-label={`${locale === 'en' ? 'Page' : 'Leht'} ${number}`} onClick={() => changeFilterPage(number)}>{number}</button> : <Link key={number} href={pageHref(number)} aria-label={`${locale === 'en' ? 'Page' : 'Leht'} ${number}`}>{number}</Link>)}
      {filtering ? <button type="button" disabled={currentPage === totalPages} onClick={() => changeFilterPage(currentPage + 1)}>{locale === 'en' ? 'Next' : 'Järgmine'}</button> : currentPage < totalPages ? <Link href={pageHref(currentPage + 1)} rel="next">{locale === 'en' ? 'Next' : 'Järgmine'}</Link> : <span aria-disabled="true">{locale === 'en' ? 'Next' : 'Järgmine'}</span>}
    </nav> : null}
    {!filtered.length ? <p className="empty-state">{locale === 'en' ? 'No matches. Try another topic or search term.' : 'Vasteid ei leitud. Proovi teist teemat või otsingusõna.'}</p> : null}
  </>
}
