import { notFound } from 'next/navigation'
import { ServiceDetailPage } from '@/components/service-pages'
import { servicesByLocale, getService } from '@/content/services'
import { pageMetadata } from '@/lib/metadata'
import { workshopMetadataCopy } from '@/content/workshop-metadata'
export const dynamicParams = false
type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return servicesByLocale.et.map(service => ({ slug: service.slug })) }
export async function generateMetadata({params}: Props) { const {slug}=await params;const service=getService('et',slug);if(!service) notFound(); return pageMetadata('et', '/services/'+slug, service.title, slug==='collaborative-workshops' ? workshopMetadataCopy('et',true).description : service.summary) }
export default async function Page({params}: Props) { const {slug}=await params;return <ServiceDetailPage locale="et" slug={slug} /> }
