import CapabilityPage from '@/components/capability/CapabilityPage'
import { capabilityMetadata } from '@/lib/capability/metadata'
import { spreadsheetReplacement } from '@/lib/capability/spreadsheetReplacement'

export const revalidate = 3600
export const metadata = capabilityMetadata(spreadsheetReplacement)

export default function Page() {
  return <CapabilityPage page={spreadsheetReplacement} />
}
