import CapabilityPage from '@/components/capability/CapabilityPage'
import { capabilityMetadata } from '@/lib/capability/metadata'
import { customSoftware } from '@/lib/capability/customSoftware'

export const revalidate = 3600
export const metadata = capabilityMetadata(customSoftware)

export default function Page() {
  return <CapabilityPage page={customSoftware} />
}
