import CapabilityPage from '@/components/capability/CapabilityPage'
import { capabilityMetadata } from '@/lib/capability/metadata'
import { workflowAutomation } from '@/lib/capability/workflowAutomation'

export const revalidate = 3600
export const metadata = capabilityMetadata(workflowAutomation)

export default function Page() {
  return <CapabilityPage page={workflowAutomation} />
}
