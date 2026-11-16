import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteShell, PageHero, BookingLink } from '@/components/site-shell'
import { ArticleLibrary, ReadingProgress, ShareArticle } from '@/components/reading-tools'
import { NewsletterBlock } from '@/components/lead-paths'
import { getPost, getWritingPosts, getResearchPost, getResearchPosts, relatedPosts } from '@/lib/writing'
import { content, pathFor, siteUrl, socialLinks, type Locale } from '@/content/site'
import { FeaturedSnippet, LatestBlogPosts } from '@/components/discovery'
import { PressWritingTeaser } from '@/components/press-writing'
import { WritingGallery } from '@/components/writing-gallery'
import galleryStyles from './writing-gallery.module.css'
import { WRITING_PAGE_SIZE, writingPagePath } from '@/content/writing-pagination'
import paginationStyles from './writing-pagination.module.css'
import { ResearchIndex } from './research-index'
import researchStyles from './research.module.css'
import { researchConsolidationFor } from '@/content/research-consolidations'
import { ResearchConsolidationNotice } from './research-notice'

export function WritingPage({ locale, research = false, page = 1 }: { locale: Locale; research?: boolean; page?: number }) {
  if (research) return <ResearchIndex locale={locale} page={page} />
  const en = locale === 'en'
  const posts = research ? getResearchPosts(locale) : getWritingPosts(locale)
  const base = research ? '/research' : '/writing'
  const c = content[locale].writing
  return <SiteShell locale={locale} currentPath={base} alternatePath={research ? undefined : pathFor(en ? 'et' : 'en', writingPagePath(page))}>
    <PageHero eyebrow={research ? en ? 'OfferSignal / Research' : 'OfferSignal / Uurimused' : c.eyebrow} title={research ? en ? 'How buying is changing.' : 'Kuidas ostmine muutub.' : c.title} intro={research ? en ? 'Research on agentic commerce, industrial buying and commercial information. What the evidence says, what remains uncertain, and what established businesses can do with it.' : 'Agentkaubanduse, tööstusliku ostmise ja kommertsinfo uurimused. Mida tõendid näitavad, mis on veel lahtine ja kuidas tegutsev ettevõte seda kasutada saab.' : c.intro} />
    {!research ? <div className="container"><a className={`text-link ${paginationStyles.jump}`} href="#press-teaser-title">{en ? 'Press, interviews & published opinions ↓' : 'Meedia, intervjuud ja arvamuslood ↓'}</a></div> : null}
    <section className="section section--tight"><div className="container"><ArticleLibrary locale={locale} page={page} pageSize={research ? undefined : WRITING_PAGE_SIZE} items={posts.map(post => ({ ...post, href: pathFor(locale, `${base}/${post.slug}`) }))} /></div></section>
    {!research ? <PressWritingTeaser locale={locale} /> : null}
    <section className="section section--beige"><div className="container library-follow"><div><p className="eyebrow">{en ? 'Keep exploring' : 'Vaata edasi'}</p><h2>{research ? en ? 'From research to a working brief.' : 'Uurimusest praktilise lähteülesandeni.' : en ? 'Ideas are better in conversation.' : 'Mõtted saavad vestluses paremaks.'}</h2></div><div>{research ? <><p>{en ? 'OfferSignal connects the research to product facts, discovery and controlled enquiry work for established manufacturers and B2B/B2B2C businesses.' : 'OfferSignal seob uurimuse tootefaktide, leitavuse ja kontrollitud päringutööga tegutsevates tootmis-, B2B- ja B2B2C ettevõtetes.'}</p><Link className="text-link" href={pathFor(locale, '/offersignal')}>OfferSignal</Link></> : <><p>{c.externalIntro}</p>{socialLinks.map(link => <a className="text-link" key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>)}</>}</div></div></section>
    <div className="container section"><NewsletterBlock locale={locale} /></div>
  </SiteShell>
}

export async function ArticlePage({ locale, slug, research = false }: { locale: Locale; slug: string; research?: boolean }) {
  if (research && researchConsolidationFor(slug)) return <ResearchConsolidationNotice locale={locale} slug={slug} />
  const post = await (research ? getResearchPost(locale, slug) : getPost(locale, slug))
  if (!post) notFound()
  const en = locale === 'en'; const base = research ? '/research' : '/writing'
  if (!research && post.gallery?.length) post.toc?.push({ id: 'article-gallery-title', title: en ? 'Images from this article' : 'Selle artikli pildid', level: 2 })
  const alternatePath = pathFor(en ? 'et' : 'en', `${base}/${post.translationSlug ?? slug}`)
  const related = relatedPosts(locale, post)
  const author = post.author || 'Sander Gansen'
  const republishedArticle = author !== 'Sander Gansen'
  const url = `${siteUrl}${pathFor(locale, `${base}/${slug}`)}/`
  const articleIdentity = post.bodyLanguage === 'en' && !post.translationSlug ? `${siteUrl}${base}/${slug}/` : url
  const schema = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Article', headline: post.title, description: post.summary, datePublished: post.date, ...(post.updatedOn ? { dateModified: post.updatedOn } : {}), ...(research && post.caseId ? { identifier: post.caseId } : {}), ...(research && post.references?.length ? { citation: post.references.map(reference => reference.url) } : {}), author: { '@type': 'Person', name: author, ...(author === 'Sander Gansen' ? { url: siteUrl } : {}) }, inLanguage: post.bodyLanguage, mainEntityOfPage: articleIdentity, ...(post.image ? { image: `${siteUrl}${post.image}` } : {}) }, { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: en ? 'Home' : 'Avaleht', item: `${siteUrl}${pathFor(locale, '/')}/`.replace(/\/\/$/, '/') }, { '@type': 'ListItem', position: 2, name: research ? en ? 'Research' : 'Uurimused' : en ? 'Writing' : 'Kirjutised', item: `${siteUrl}${pathFor(locale, base)}/` }, { '@type': 'ListItem', position: 3, name: post.title, item: url }] }] }
  return <SiteShell locale={locale} currentPath={`${base}/${slug}`} alternatePath={alternatePath}>
    <ReadingProgress /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <header className="article-header container"><Link className="back-link" href={pathFor(locale, base)}>← {research ? en ? 'All research' : 'Kõik uurimused' : content[locale].writing.back}</Link><div className="tags">{post.tags.map(tag => <Link key={tag} href={`${pathFor(locale, base)}#library`}>{tag}</Link>)}</div><p className="meta">{post.dateLabel} · {post.readingTime} · {author}</p><h1>{post.title}</h1><p className="article-deck">{post.summary}</p><ShareArticle url={url} title={post.title} locale={locale} /></header>
    {post.image ? research ? <figure className={`container ${researchStyles.cover}`}><div className={`${researchStyles.coverArt}${post.imageDarkBackground ? ` ${researchStyles.dark}` : ''}`}><img src={post.image} alt={post.imageAlt || ''} width={post.imageWidth ?? 1400} height={post.imageHeight ?? 800} /></div>{post.imageSourceUrl ? <figcaption>{en ? 'Editorial case identification. Image/mark from ' : 'Juhtumi visuaalne tähistus. Pilt või märk pärineb allikast '}<a href={post.imageSourceUrl} target="_blank" rel="noreferrer">{post.imageSourceLabel}</a>{en ? '. Not a client badge or endorsement.' : '. See ei tähista kliendisuhet ega heakskiitu.'}</figcaption> : null}</figure> : <figure className="article-cover container"><img className={galleryStyles.cover} src={post.image} alt={post.imageAlt || ''} width={post.imageWidth ?? 1400} height={post.imageHeight ?? 800} /></figure> : null}
    <div className="container article-layout">
      <aside className="article-toc"><nav aria-label={en ? 'Table of contents' : 'Sisukord'}><p className="eyebrow">{en ? 'In this article' : 'Selles loos'}</p><ol>{post.toc?.map(item => <li className={item.level === 3 ? 'toc-sub' : ''} key={item.id}><a href={`#${item.id}`}>{item.title}</a></li>)}</ol></nav><div className="toc-cta"><p>{en ? 'A real question behind the reading?' : 'Kas loo taga on päris äriküsimus?'}</p><BookingLink locale={locale} className="text-link" label={en ? 'Let’s talk' : 'Räägime'} /></div></aside>
      <article className={`article-body-wrap${!research ? ` ${galleryStyles.writingBody}` : ` ${researchStyles.article}`}`}>
        {research && post.caseId ? <div className={researchStyles.caseContext}><p>{en ? 'Source record: ' : 'Allikakirje: '}<strong>{post.caseId}</strong></p><p>{en ? 'Article edition prepared: ' : 'Artikli väljaanne valmis: '}{post.dateLabel}. {en ? 'This is not the publication date of every cited source.' : 'See ei ole kõigi viidatud allikate avaldamiskuupäev.'}</p><p>{en ? 'Research horizon: ' : 'Uurimuse ajahorisont: '}{post.researchHorizon}</p></div> : null}
        {(research && post.historical) || post.sourceUrl || post.bodyLanguage !== locale ? <div className="source-context">{research && post.historical ? <p>{en ? 'From the archive. This piece reflects the ideas and circumstances at its original publication date; product plans and market conditions may have changed.' : 'Arhiivist. Lugu peegeldab algse avaldamise aja mõtteid ja olukorda; tooteplaanid ning turuolud võivad olla muutunud.'}</p> : null}{post.bodyLanguage !== locale ? <p lang={locale}>{en ? 'Original article in Estonian.' : 'Algne artikkel on inglise keeles. Lehe navigeerimine on eestikeelne.'}</p> : null}{post.sourceUrl ? <>{!research ? <p className={paginationStyles.sourceNote}>{en ? `This article was originally published${post.sourceLabel ? ` on ${post.sourceLabel}` : ' elsewhere'}. The link below opens the original publication in a new tab.` : `See artikkel ilmus algselt${post.sourceLabel ? ` väljaandes ${post.sourceLabel}` : ' mujal'}. Allolev link avab algse avaldamiskoha uuel vahelehel.`}</p> : null}<a href={post.sourceUrl} target="_blank" rel="noreferrer">{post.sourceLabel || (en ? 'Original publication' : 'Algne avaldamiskoht')}</a></> : null}</div> : null}
        <FeaturedSnippet question={en ? 'What is this article about?' : 'Millest see lugu räägib?'} answer={post.summary} attribution={en ? 'Article overview' : 'Artikli ülevaade'} />
        <div id="article-body" className={`prose${!research ? ` ${galleryStyles.writingProse}` : ''}`} lang={post.bodyLanguage} dangerouslySetInnerHTML={{ __html: post.html ?? '' }} />
        {research && post.references?.length ? <ol className={`prose ${researchStyles.references}`} aria-label={en ? 'Research source references' : 'Uurimuse allikaviited'}>{post.references.map(reference => <li key={reference.label}><span>[{reference.label}] </span><a href={reference.url} target="_blank" rel="noreferrer">{reference.title}</a></li>)}</ol> : null}
        {!research && post.gallery?.length ? <WritingGallery images={post.gallery} locale={locale} /> : null}
        {republishedArticle ? <div className="article-author"><div><strong>{author}</strong><p>{en ? 'Original article author. This English republication is preserved in Sander Gansen’s archive.' : 'Algse artikli autor. Ingliskeelne taasavaldus on säilitatud Sander Ganseni arhiivis.'}</p><Link className="text-link" href={pathFor(locale, '/about')}>{en ? 'About Sander, the archive owner' : 'Arhiivi omaniku Sanderi kohta'}</Link></div></div> : (
        <div className="article-author"><img src="/images/sander-gansen.webp" alt="Sander Gansen" width={72} height={72} loading="lazy" /><div><strong>Sander Gansen</strong><p>{en ? 'Hands-on product, business and AI leadership for executives of established companies. Working on agentic commerce through OfferSignal.' : 'Praktiline toote-, äri- ja AI juhtimine tegutsevate ettevõtete juhtidele. Agentkaubanduse töö OfferSignali kaudu.'}</p><Link className="text-link" href={pathFor(locale, '/about')}>{en ? 'About Sander' : 'Sanderist'}</Link></div></div>
        )}
        <ShareArticle url={url} title={post.title} locale={locale} />
      </article>
    </div>
    <section className="section section--beige"><div className="container"><div className="section-heading"><p className="eyebrow">{en ? 'Continue the thread' : 'Jätka mõttelõnga'}</p><h2>{en ? 'Worth reading next.' : 'Mida järgmiseks lugeda.'}</h2></div><div className="related-grid">{related.map(item => <Link className="related-card" key={`${item.kind}-${item.slug}`} href={pathFor(locale, `${item.kind === 'research' ? '/research' : '/writing'}/${item.slug}`)}><p className="meta">{item.readingTime}</p><h3>{item.title}</h3><p>{item.summary}</p><span className="text-link">{en ? 'Read article' : 'Loe artiklit'}</span></Link>)}</div></div></section>
    <LatestBlogPosts locale={locale} exclude={slug} preserveSelection={research} />
    <div className="container section"><NewsletterBlock locale={locale} /></div>
  </SiteShell>
}
