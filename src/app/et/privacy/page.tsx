import { LegalPage } from '@/components/legal-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('et', '/privacy', "Privaatsustingimused — SAAG Consult OÜ", "SAAG Consult OÜ eesmärgid, nõusolek, õigused, salvestus, välised teenused ning isikuandmete töötlemine.")
export default function Page() { return <LegalPage locale="et" kind="privacy" /> }
