import CommercialServicePage from '@/components/commercial/CommercialServicePage'
import { systemsReview } from '@/lib/commercial/systemsReview'
import { commercialMetadata } from '@/lib/commercial/metadata'

export const metadata = commercialMetadata(systemsReview)

export default function Page() {
  return <CommercialServicePage service={systemsReview} />
}
