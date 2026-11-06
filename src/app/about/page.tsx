import { AboutPage } from '@/components/about-page'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata(
  'en',
  '/about',
  'About Sander Gansen: my background and work',
  'I have built products, led commercial teams and organised international events. Read about my experience in business, applied AI and the interests I make time for outside work.',
)

export default function Page() {
  return <AboutPage locale="en" />
}
