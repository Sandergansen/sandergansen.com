import { socialLinks, siteUrl, type Locale, pathFor } from '@/content/site'
import type { Service } from '@/content/services'
export function SiteStructuredData() {
  const schema={'@context':'https://schema.org','@graph':[{'@type':'Person','@id':`${siteUrl}/#person`,name:'Sander Gansen',url:siteUrl,jobTitle:'Founder & Operator',image:`${siteUrl}/images/sander-gansen.webp`,description:'Hands-on product, business and AI leadership for executives of established companies.',address:{'@type':'PostalAddress',addressLocality:'Tallinn',addressCountry:'EE'},sameAs:socialLinks.map(link=>link.href)},{'@type':'WebSite','@id':`${siteUrl}/#website`,name:'Sander Gansen',url:siteUrl,inLanguage:['en','et'],publisher:{'@id':`${siteUrl}/#person`}}]}
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
}
export function ServiceStructuredData({locale,service}:{locale:Locale;service:Service}) {
  const price = service.slug==='product-to-market-reset'?'5000':service.slug==='interim-leadership'?'9000':service.slug==='business-ai-workshop'?'2000':undefined
  const schema={'@context':'https://schema.org','@graph':[{'@type':'Service',name:service.title,description:service.summary,url:`${siteUrl}${pathFor(locale,`/services/${service.slug}`)}/`,provider:{'@type':'Person',name:'Sander Gansen',url:siteUrl},serviceType:service.shortTitle,...(price?{offers:{'@type':'Offer',price,priceCurrency:'EUR',description:service.price,priceSpecification:{'@type':'UnitPriceSpecification',price,priceCurrency:'EUR',valueAddedTaxIncluded:false,...(service.slug==='interim-leadership'?{unitText:'month'}:{})}}}:{})},{'@type':'FAQPage',mainEntity:service.faqs.map(faq=>({'@type':'Question',name:faq.question,acceptedAnswer:{'@type':'Answer',text:faq.answer}}))}]}
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
}
