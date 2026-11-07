import { LegalPage } from '@/components/legal-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('en', '/privacy', "Privacy Policy - SAAG Consult OÜ", "Purposes, consent, rights, storage, external services and personal-information processing by SAAG Consult OÜ.")
export default function Page() { return <LegalPage locale="en" kind="privacy" /> }
