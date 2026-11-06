import { WorkshopsPage } from '@/components/extra-pages'
import { pageMetadata } from '@/lib/metadata'
import { workshopMetadataCopy } from '@/content/workshop-metadata'
const copy = workshopMetadataCopy('en')
export const metadata = pageMetadata('en', '/workshops', copy.title, copy.description)
export default function Page() { return <WorkshopsPage locale="en" /> }
