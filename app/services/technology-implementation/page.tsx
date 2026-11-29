import CommercialServicePage from '@/components/commercial/CommercialServicePage'
import { implementation } from '@/lib/commercial/implementation'
import { commercialMetadata } from '@/lib/commercial/metadata'

export const metadata = commercialMetadata(implementation)

export default function Page() {
  return <CommercialServicePage service={implementation} />
}
