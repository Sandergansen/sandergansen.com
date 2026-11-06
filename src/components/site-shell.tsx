import Link from 'next/link'
import type { ReactNode } from 'react'
import { calendlyUrl, content, navigation, otherLocalePath, pathFor, socialLinks, type Locale } from '@/content/site'
import { ConsentSettingsButton } from '@/components/consent-manager'
import { Breadcrumbs, SEOLinks } from '@/components/discovery'
import { ContactActions } from '@/components/contact-links'

type ShellProps = { locale: Locale; currentPath: string; alternatePath?: string; children: ReactNode }
export function BookingLink({ locale, className = 'button button--primary', label }: { locale: Locale; className?: string; label?: string }) {
  return <a className={className} href={calendlyUrl} target="_blank" rel="noreferrer">{label ?? content[locale].navBook}</a>
}
export function SectionEyebrow({ children }: { children: ReactNode }) { return <p className="eyebrow">{children}</p> }
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: ReactNode }) {
  return <section className="page-hero"><div className="container"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{intro ? <p className="page-hero__intro">{intro}</p> : null}{children}</div></section>
}
export function Close({ locale, title, body }: { locale: Locale; title?: string; body?: string }) {
  return <section className="section"><div className="container closing-panel"><div><p className="eyebrow">{locale === 'en' ? 'A useful place to start' : 'Kasulik alguspunkt'}</p><h2>{title ?? (locale === 'en' ? 'Let’s talk about the work ahead.' : 'Räägime ees seisvast tööst.')}</h2><p>{body ?? (locale === 'en' ? 'One priority, the responsibility it needs, and the people around it. Start with a 25-minute conversation.' : 'Üks prioriteet, vajalik vastutus ja inimesed selle ümber. Alustame 25-minutilisest vestlusest.')}</p></div><BookingLink locale={locale} label={locale === 'en' ? 'Discuss your priority' : 'Räägime sinu prioriteedist'} /></div></section>
}
export function SiteShell({ locale, currentPath, alternatePath, children }: ShellProps) {
  const c = content[locale]
  const languageHref = alternatePath ?? otherLocalePath(locale, currentPath)
  return <div className="site-shell" lang={locale}>
    <a className="skip-link" href="#main-content">{c.a11y.skip}</a>
    <header className="site-header"><div className="container header-inner">
      <Link className="wordmark" href={pathFor(locale, '/')} aria-label={locale === 'en' ? 'Sander Gansen home' : 'Sander Gansen avaleht'}><span className="wordmark-symbol" aria-hidden="true">sg<span>·</span></span><span>Sander<br />Gansen</span></Link>
      <nav className="desktop-nav" aria-label={c.a11y.primaryNavigation}>{navigation[locale].map(item => <Link aria-current={currentPath === item.href || currentPath.startsWith(`${item.href}/`) ? 'page' : undefined} key={item.href} href={pathFor(locale, item.href)}>{item.label}</Link>)}</nav>
      <div className="header-actions"><Link className="language-link" href={languageHref} lang={locale === 'en' ? 'et' : 'en'} aria-label={locale === 'en' ? 'Read in Estonian' : 'Read in English'}>{c.languageName}</Link><BookingLink locale={locale} className="button button--header" /></div>
      <details className="mobile-menu"><summary aria-label={c.a11y.openNavigation}><span></span><span></span></summary><nav aria-label={c.a11y.mobileNavigation}>{navigation[locale].map(item => <Link key={item.href} href={pathFor(locale, item.href)}>{item.label}</Link>)}<Link href={pathFor(locale, '/about')}>{locale === 'en' ? 'About Sander' : 'Sanderist'}</Link><Link href={languageHref}>{locale === 'en' ? 'Eesti keeles' : 'In English'}</Link><BookingLink locale={locale} /></nav></details>
    </div></header>
    <main id="main-content"><Breadcrumbs locale={locale} currentPath={currentPath} />{children}</main>
    <SEOLinks locale={locale} />
    <footer className="site-footer"><div className="container footer-main"><div><Link className="footer-wordmark" href={pathFor(locale, '/')}>Sander Gansen<span>·</span></Link><p>{c.footerLine}</p><BookingLink locale={locale} label={locale === 'en' ? 'Book a conversation' : 'Broneeri vestlus'} /></div><div><h2>{locale === 'en' ? 'Explore' : 'Vaata lähemalt'}</h2>{[...navigation[locale], { href: '/about', label: locale === 'en' ? 'About' : 'Minust' }].map(link => <Link href={pathFor(locale, link.href)} key={link.href}>{link.label}</Link>)}</div><div><h2>{locale === 'en' ? 'In conversation' : 'Vestleme'}</h2>{socialLinks.map(link => <a href={link.href} key={link.label} target="_blank" rel="noreferrer">{link.label}</a>)}<ContactActions locale={locale} /><Link href={pathFor(locale, '/subscribe')}>{locale === 'en' ? 'Email updates' : 'Uuendused e-postiga'}</Link><a href="/feed.xml">RSS</a></div></div><div className="container footer-bottom"><p>© {new Date().getFullYear()} Sander Gansen · Tallinn</p><Link href={pathFor(locale, '/privacy')}>{locale === 'en' ? 'Privacy & external services' : 'Privaatsus ja välised teenused'}</Link><span>Product. AI. Market leadership.</span></div></footer>
    <div className="legal-footer"><Link href={pathFor(locale, '/faq')}>{locale === 'en' ? 'FAQ' : 'KKK'}</Link><Link href={pathFor(locale, '/terms')}>{locale === 'en' ? 'Terms' : 'Tingimused'}</Link><ConsentSettingsButton locale={locale} /></div>
  </div>
}
