import { LegalPage } from '@/components/legal-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('et', '/terms', "Veebilehe ja teenuste tingimused - SAAG Consult OÜ", "Ulatus, koostöö, tasud, intellektuaalomand, välised teenused ja vastutustundlik agentide ligipääs.")
export default function Page() { return <LegalPage locale="et" kind="terms" /> }
