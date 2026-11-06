'use client'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { analyticsConfig } from '@/content/analytics'
import type { Locale } from '@/content/site'

type Consent = { analytics: boolean; marketing: boolean; preferences: boolean; savedAt: number; version: number }
const key='sg-consent-v1';const lifetime=180*24*60*60*1000
const empty: Consent={analytics:false,marketing:false,preferences:false,savedAt:0,version:1}
export function readConsent(): Consent | undefined {
  try { const data=JSON.parse(localStorage.getItem(key)??'null'); if(data?.version===1 && typeof data.savedAt==='number' && data.savedAt>0 && Date.now()-data.savedAt<lifetime && ['analytics','marketing','preferences'].every(k=>typeof data[k]==='boolean')) return data } catch {}
}
declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args:unknown[])=>void; sgAnalyticsStarted?: boolean; sgGoogleConsentInitialized?: boolean } }
function googleCommand(...args:unknown[]): void
function googleCommand() {
  window.dataLayer??=[]
  // Google dispatches gtag commands from Arguments objects, not ordinary arrays.
  // eslint-disable-next-line prefer-rest-params -- Required by the Google command parser.
  window.dataLayer.push(arguments)
}
function initializeGoogleConsent() {
  window.gtag = googleCommand
  if(window.sgGoogleConsentInitialized)return
  googleCommand('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted'})
  window.sgGoogleConsentInitialized=true
}
function googleConsent(consent:Consent) { initializeGoogleConsent();googleCommand('consent','update',{analytics_storage:consent.analytics?'granted':'denied',ad_storage:consent.marketing?'granted':'denied',ad_user_data:consent.marketing?'granted':'denied',ad_personalization:consent.marketing?'granted':'denied',functionality_storage:consent.preferences?'granted':'denied',personalization_storage:consent.preferences?'granted':'denied',security_storage:'granted'}) }
function startAnalytics(consent:Consent) {
  googleConsent(consent)
  const gtm=/^GTM-[A-Z0-9]+$/.test(analyticsConfig.gtmContainerId)?analyticsConfig.gtmContainerId:''
  const ga=/^G-[A-Z0-9]+$/.test(analyticsConfig.ga4MeasurementId)?analyticsConfig.ga4MeasurementId:''
  if(window.sgAnalyticsStarted)return
  let url=''
  if(gtm){ if(!consent.analytics || (analyticsConfig.gtmRequiresMarketingConsent&&!consent.marketing))return;window.dataLayer?.push({'gtm.start':Date.now(),event:'gtm.js'});url=`https://www.googletagmanager.com/gtm.js?id=${gtm}` }
  else if(ga&&consent.analytics){window.gtag=googleCommand;googleCommand('js',new Date());googleCommand('config',ga,{send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:consent.marketing});url=`https://www.googletagmanager.com/gtag/js?id=${ga}`}
  if(url){const script=document.createElement('script');script.id='sg-google-analytics';script.async=true;script.src=url;script.onerror=()=>{script.remove();window.sgAnalyticsStarted=false};window.sgAnalyticsStarted=true;document.head.prepend(script)}
}
function removeOptionalCookies(){ const names=document.cookie.split(';').map(c=>c.trim().split('=')[0]).filter(n=>/^(_ga|_gid|_gat|_gcl|_gac)/.test(n)); const host=location.hostname; const domains=['',host,`.${host}`,`.${host.split('.').slice(-2).join('.')}`]; for(const name of names)for(const domain of domains)document.cookie=`${name}=;Max-Age=0;path=/;${domain?`domain=${domain};`:''}SameSite=Lax` }
export function ConsentManager({locale}:{locale:Locale}) {
  const [visible,setVisible]=useState(false);const [custom,setCustom]=useState(false);const [consent,setConsent]=useState<Consent>(empty)
  const pathname = usePathname()
  const previousPath = useRef(pathname)
  const dialog=useRef<HTMLDialogElement>(null);const priorFocus=useRef<HTMLElement|null>(null);const en=locale==='en'
  useEffect(()=>{const saved=readConsent();if(saved){setConsent(saved);startAnalytics(saved)}else setVisible(true)},[])
  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    const saved = readConsent()
    if (!saved?.analytics || !window.sgAnalyticsStarted) return
    if (analyticsConfig.gtmContainerId) {
      if (!analyticsConfig.gtmRequiresMarketingConsent || saved.marketing) window.dataLayer?.push({ event: 'sg_page_view', page_path: pathname, page_location: location.href, page_title: document.title })
    } else if (analyticsConfig.ga4MeasurementId) {
      googleCommand('event', 'page_view', { page_path: pathname, page_location: location.href, page_title: document.title })
    }
  }, [pathname])
  useEffect(()=>{const open=()=>{priorFocus.current=document.activeElement as HTMLElement;const saved=readConsent();setConsent(saved??empty);setCustom(true);setVisible(true)};window.addEventListener('sg-open-consent',open);return()=>window.removeEventListener('sg-open-consent',open)},[])
  useEffect(()=>{if(visible&&custom&&!dialog.current?.open)dialog.current?.showModal();if(!visible||!custom)dialog.current?.close()},[visible,custom])
  function save(value:Consent){const saved={...value,savedAt:Date.now(),version:1};const old=readConsent()??consent;try{localStorage.setItem(key,JSON.stringify(saved))}catch{}setConsent(saved);setVisible(false);setCustom(false);googleConsent(saved);window.dispatchEvent(new CustomEvent('sg-consent-change',{detail:saved}));const revoke=(old.analytics&&!saved.analytics)||(old.marketing&&!saved.marketing)||(window.sgAnalyticsStarted&&(!saved.analytics||!saved.marketing));if(!saved.preferences){try{sessionStorage.removeItem('sg-scroll-positions')}catch{}}if(revoke){removeOptionalCookies();location.reload()}else{startAnalytics(saved);priorFocus.current?.focus()}}
  const choices=<div className="consent-actions"><button onClick={()=>save({...empty})}>{en?'Reject optional':'Keeldu valikulistest'}</button><button onClick={()=>setCustom(true)}>{en?'Choose settings':'Vali sätted'}</button><button onClick={()=>save({...empty,analytics:true,marketing:true,preferences:true})}>{en?'Accept all':'Nõustu kõigega'}</button></div>
  return <>
    {visible&&!custom?<section className="consent-banner" aria-label={en?'Cookie choices':'Küpsiste valikud'}><div><h2>{en?'Your choice. No optional tracking by default.':'Sinu valik. Vaikimisi pole valikulist jälgimist.'}</h2><p>{en?'We remember your consent. Optional Google analytics and marketing tags only load after permission and configuration. You can change your choice in the footer.':'Jätame sinu nõusoleku meelde. Valikuline Google’i analüütika ja turundussildid laaditakse ainult loal ning pärast seadistamist. Valikut saad muuta jalusest.'} <a href={locale==='en'?'/privacy/':'/et/privacy/'}>{en?'Privacy policy':'Privaatsustingimused'}</a></p></div>{choices}</section>:null}
    <dialog ref={dialog} className="consent-dialog" aria-labelledby="consent-title" onCancel={()=>{setCustom(false);setVisible(false);priorFocus.current?.focus()}}><h2 id="consent-title">{en?'Privacy preferences':'Privaatsuseelistused'}</h2><p>{en?'Optional choices start off. Rejecting does not block the website, writing or booking links.':'Valikulised sätted on alguses välja lülitatud. Keeldumine ei takista veebilehe, kirjutiste ega broneerimislinkide kasutamist.'}</p><div className="consent-option"><strong>{en?'Necessary consent record':'Vajalik nõusolekukirje'}</strong><p>{en?'Remembers your choice for 180 days. Always used when you save a choice.':'Jätab sinu valiku meelde 180 päevaks. Kasutatakse valiku salvestamisel.'}</p></div>{(['analytics','marketing','preferences']as const).map(category=><label className="consent-option" key={category}><span><strong>{category==='analytics'?en?'Analytics':'Analüütika':category==='marketing'?en?'Marketing':'Turundus':en?'Preferences':'Eelistused'}</strong><small>{category==='analytics'?en?'GA4 visits and interactions, when configured.':'GA4 külastused ja tegevused pärast seadistamist.':category==='marketing'?en?'Allows configured GTM marketing tags. GTM requires both analytics and marketing permission.':'Lubab seadistatud GTM-i turundussildid. GTM vajab analüütika- ja turundusluba.':en?'Remembers reading position in this tab for back/forward navigation.':'Jätab selles vahelehes lugemiskoha meelde tagasi/edasi liikumiseks.'}</small></span><input type="checkbox" checked={consent[category]} onChange={e=>setConsent({...consent,[category]:e.target.checked})}/></label>)}<div className="consent-actions"><button onClick={()=>save({...empty})}>{en?'Reject optional':'Keeldu valikulistest'}</button><button onClick={()=>save(consent)}>{en?'Save choices':'Salvesta valikud'}</button><button onClick={()=>{setVisible(false);setCustom(false);priorFocus.current?.focus()}}>{en?'Close without saving':'Sulge salvestamata'}</button></div></dialog>
  </>
}
export function ConsentSettingsButton({locale}:{locale:Locale}){return <button className="consent-settings" onClick={()=>window.dispatchEvent(new Event('sg-open-consent'))}>{locale==='en'?'Cookie settings':'Küpsiste sätted'}</button>}
