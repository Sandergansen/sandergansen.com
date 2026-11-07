import { LegalPage } from '@/components/legal-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('en', '/terms', "Website & Service Terms - SAAG Consult OÜ", "Scope, engagements, fees, intellectual property, external services and responsible agent access.")
export default function Page() { return <LegalPage locale="en" kind="terms" /> }
