import { SelectedWorkOverview } from '@/components/selected-work-pages'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata(
  'en',
  '/projects',
  'Selected work: projects I have helped build',
  'My work with Robotex, Shipitwise, Springrise, Kiri, WOF Labs, BananaConf, BooksShark and Perxify, including the decisions and experience behind each project.',
)

export default function Page() {
  return <SelectedWorkOverview locale="en" />
}
