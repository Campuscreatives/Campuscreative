import {
  Briefcase,
  ShoppingBag,
  Palette,
  Rocket,
  UtensilsCrossed,
  RefreshCw,
  Search,
  Server,
  CodeXml,
  MessageCircle,
  PenTool,
  ShieldCheck,
  Smartphone,
  Cpu,
  Target,
  FileCheck,
  Gauge,
  LifeBuoy,
  Sparkles,
  Layers,
  Zap,
  Compass,
  Boxes,
  Globe,
  Users,
  UserRoundCog,
} from 'lucide-react'

/**
 * Central icon registry.
 *
 * Data files reference icons by name so they can be imported by the Node
 * sitemap generator without pulling in React. This map is the only place
 * where an icon name is resolved to a component.
 */
export const ICONS = {
  Briefcase,
  ShoppingBag,
  Palette,
  Rocket,
  UtensilsCrossed,
  RefreshCw,
  Search,
  Server,
  CodeXml,
  MessageCircle,
  PenTool,
  ShieldCheck,
  Smartphone,
  Cpu,
  Target,
  FileCheck,
  Gauge,
  LifeBuoy,
  Sparkles,
  Layers,
  Zap,
  Compass,
  Boxes,
  Globe,
  Users,
  UserRoundCog,
}

export function getIcon(name) {
  return ICONS[name] ?? Sparkles
}

/**
 * Renders an icon by name.
 *
 * @param {object} props
 * @param {string} props.name  Icon name from the registry.
 * @param {string} [props.className]
 */
export default function ServiceIcon({ name, className = 'h-5 w-5', ...rest }) {
  const Icon = getIcon(name)
  return <Icon className={className} aria-hidden="true" {...rest} />
}
