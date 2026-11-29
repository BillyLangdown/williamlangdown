import CapabilityPage from '@/components/capability/CapabilityPage'
import { capabilityMetadata } from '@/lib/capability/metadata'
import { softwareIntegrations } from '@/lib/capability/softwareIntegrations'

export const revalidate = 3600
export const metadata = capabilityMetadata(softwareIntegrations)

export default function Page() {
  return <CapabilityPage page={softwareIntegrations} />
}
