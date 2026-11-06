'use client'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { readConsent } from '@/components/consent-manager'

const storageKey = 'sg-scroll-positions'
const positions: Record<string, number> = {}
const keyFor = (value: string) => value.replace(/\/$/, '') || '/'
type RestoreRequest = { kind: 'history' | 'hash'; top?: number }

function hashTarget() {
  if (!location.hash) return null
  try { return document.getElementById(decodeURIComponent(location.hash.slice(1))) }
  catch { return null }
}

export function ScrollRestoration() {
  const pathname = usePathname()
  const [navigationVersion, setNavigationVersion] = useState(0)
  const activePath = useRef(keyFor(pathname))
  const mounted = useRef(false)
  const leaving = useRef(false)
  const pending = useRef<RestoreRequest | null>(null)
  const historyHref = useRef<string | null>(null)

  useEffect(() => {
    const old = history.scrollRestoration
    history.scrollRestoration = 'manual'
    if (typeof history.state?.sgScrollY === 'number') {
      pending.current = { kind: 'history', top: history.state.sgScrollY }
    }
    if (readConsent()?.preferences) {
      try { Object.assign(positions, JSON.parse(sessionStorage.getItem(storageKey) ?? '{}')) } catch {}
    }
    const save = () => {
      if (pending.current || leaving.current) return
      positions[activePath.current] = scrollY
      if (readConsent()?.preferences) {
        try { sessionStorage.setItem(storageKey, JSON.stringify(positions)) } catch {}
      }
    }
    const snapshot = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as Element)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor || (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) return
      const href = anchor.getAttribute('href')
      if (!href || (!href.startsWith('/') && !href.startsWith('#')) || href.startsWith('//')) return
      const target = new URL(href, location.origin)
      const samePath = keyFor(target.pathname) === keyFor(location.pathname)
      if (samePath && (!target.hash || target.hash === location.hash)) return
      positions[keyFor(location.pathname)] = scrollY
      history.replaceState({ ...history.state, sgScrollY: scrollY }, '')
      if (!samePath) leaving.current = true
    }
    const pop = (event: PopStateEvent) => {
      leaving.current = false
      historyHref.current = location.href
      pending.current = {
        kind: 'history',
        top: typeof event.state?.sgScrollY === 'number'
          ? event.state.sgScrollY
          : location.hash ? undefined : positions[keyFor(location.pathname)],
      }
      // Same-path history does not change usePathname. Schedule an explicit
      // effect, after Next's route rendering, for both kinds of history entry.
      setNavigationVersion(value => value + 1)
    }
    const hash = () => {
      // Popstate is followed by hashchange; preserve the history entry's
      // saved reading offset rather than replacing it with the anchor top.
      if (historyHref.current === location.href) { historyHref.current = null; return }
      historyHref.current = null
      if (pending.current?.kind === 'history') return
      leaving.current = false
      pending.current = { kind: 'hash' }
      setNavigationVersion(value => value + 1)
    }
    document.addEventListener('click', snapshot, true)
    window.addEventListener('popstate', pop)
    window.addEventListener('hashchange', hash)
    window.addEventListener('scroll', save, { passive: true })
    window.addEventListener('pagehide', save)
    return () => {
      history.scrollRestoration = old
      document.removeEventListener('click', snapshot, true)
      window.removeEventListener('popstate', pop)
      window.removeEventListener('hashchange', hash)
      window.removeEventListener('scroll', save)
      window.removeEventListener('pagehide', save)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = pathname === '/et' || pathname.startsWith('/et/') ? 'et' : 'en'
    activePath.current = keyFor(pathname)
    leaving.current = false
    const first = !mounted.current
    mounted.current = true
    const request = pending.current
    let inner = 0
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => {
        if (request?.top !== undefined) window.scrollTo({ top: request.top, behavior: 'instant' })
        else if (location.hash) hashTarget()?.scrollIntoView({ behavior: 'instant' })
        else if (!first) window.scrollTo({ top: 0, behavior: 'instant' })
        if (pending.current === request) pending.current = null
      })
    })
    return () => { cancelAnimationFrame(outer); cancelAnimationFrame(inner) }
  }, [pathname, navigationVersion])
  return null
}
