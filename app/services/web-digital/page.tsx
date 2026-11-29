import CapabilityPage from '@/components/capability/CapabilityPage'
import { capabilityMetadata } from '@/lib/capability/metadata'
import { webDigital } from '@/lib/capability/webDigital'

export const revalidate = 3600
export const metadata = capabilityMetadata(webDigital)

export default function Page() {
  return <CapabilityPage page={webDigital} />
}
