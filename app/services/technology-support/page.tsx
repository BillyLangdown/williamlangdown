import CommercialServicePage from '@/components/commercial/CommercialServicePage'
import { support } from '@/lib/commercial/support'
import { commercialMetadata } from '@/lib/commercial/metadata'

export const metadata = commercialMetadata(support)

export default function Page() {
  return <CommercialServicePage service={support} />
}
