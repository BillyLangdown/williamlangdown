import CapabilityPage from '@/components/capability/CapabilityPage'
import { capabilityMetadata } from '@/lib/capability/metadata'
import { aiImplementation } from '@/lib/capability/aiImplementation'

export const revalidate = 3600
export const metadata = capabilityMetadata(aiImplementation)

export default function Page() {
  return <CapabilityPage page={aiImplementation} />
}
