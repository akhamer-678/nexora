import { Armchair, Building, ClipboardCheck, Home, Hotel, ShoppingBag, Trees } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ServiceIcon } from '@/features/services/types'

/**
 * The single place the `ServiceIcon` union is resolved to a Lucide component.
 * Because the union is closed, this map is exhaustive — adding a service icon to
 * the domain forces a compiler error until it is registered here.
 */
const REGISTRY: Record<ServiceIcon, LucideIcon> = {
  Building,
  ShoppingBag,
  Hotel,
  Home,
  Trees,
  Armchair,
  ClipboardCheck,
}

export function ServiceGlyph({
  name,
  className,
}: {
  readonly name: ServiceIcon
  readonly className?: string
}) {
  const Icon = REGISTRY[name]
  return <Icon className={className} aria-hidden="true" />
}
