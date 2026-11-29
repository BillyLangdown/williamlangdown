import CommercialServicePage from '@/components/commercial/CommercialServicePage'
import { consultation } from '@/lib/commercial/consultation'
import { commercialMetadata } from '@/lib/commercial/metadata'

export const metadata = commercialMetadata(consultation)

export default function Page() {
  return <CommercialServicePage service={consultation} />
}
