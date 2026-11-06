import { WorkshopsPage } from '@/components/extra-pages'
import { pageMetadata } from '@/lib/metadata'
import { workshopMetadataCopy } from '@/content/workshop-metadata'
const copy = workshopMetadataCopy('et')
export const metadata = pageMetadata('et', '/workshops', copy.title, copy.description)
export default function Page() { return <WorkshopsPage locale="et" /> }
