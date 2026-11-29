import CommercialServicePage from '@/components/commercial/CommercialServicePage'
import { commercialMetadata } from '@/lib/commercial/metadata'
import { websiteAudit } from '@/lib/commercial/websiteAudit'

export const metadata = commercialMetadata(websiteAudit)

export default function Page() {
  return <CommercialServicePage service={websiteAudit} />
}
