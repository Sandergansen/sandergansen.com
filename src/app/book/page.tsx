import { BookPage } from '@/components/site-pages'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata('en', '/book', "Discuss Your Executive Priority", "Book a 25-minute conversation with Sander Gansen about a focused assignment, interim responsibility, Business & AI Workshop or OfferSignal.")
export default function Page() { return <BookPage locale="en" /> }
