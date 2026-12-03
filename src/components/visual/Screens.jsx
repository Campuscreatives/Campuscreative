import { cn } from '../../lib/cn.js'

/**
 * Screen content for the device mockups.
 *
 * These are drawn interfaces, and they are almost always seen small, inside
 * a laptop or a phone. Everything here is therefore simplified and set large
 * enough to read at that size: fewer columns, shorter labels, nothing
 * truncated.
 *
 * The commerce panel is built from the real Subwikha's Hub catalogue, so the
 * product names and prices are the ones customers actually pay. The rest are
 * interface concepts, and every one of them is labelled as such.
 */

/** A small badge marking an interface as a concept rather than a live screen. */
export function ConceptTag({ className }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-full bg-white/10 px-2 py-[3px] font-display text-[0.55rem] font-semibold tracking-[0.06em] whitespace-nowrap text-white/70 uppercase',
        className,
      )}
    >
      Concept
    </span>
  )
}

/** A photograph of the live Subwikha's Hub site. */
export function LiveSiteScreen({ src, alt, fit = 'contain' }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-night">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn(
          'h-full w-full object-top',
          fit === 'cover' ? 'object-cover' : 'object-contain',
        )}
      />
    </div>
  )
}

/**
 * A commerce interface built from the real Subwikha's Hub catalogue.
 *
 * The product names and prices are the ones customers actually pay. The
 * layout is drawn to look like the mobile storefront, because that is where
 * most of the orders are placed.
 */
export function CommerceScreen() {
  const products = [
    { name: 'Pipe Cleaner Bouquet', price: '₹179', tone: 'bg-[#d8b98a]' },
    { name: 'Resin Photo Keychain', price: '₹149', tone: 'bg-[#9fb7d4]' },
    { name: 'Resin Photo Coaster', price: '₹259', tone: 'bg-[#c9a9b6]' },
  ]

  const chips = ['All', 'Bouquets', 'Frames', 'Resin']

  return (
    <div className="flex h-full w-full flex-col bg-[#0d0d0d] text-white">
      {/* Top bar */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 px-3 pt-4 pb-2.5">
        <span className="truncate font-display text-[0.5rem] font-semibold tracking-[0.08em] text-[#d4af37] uppercase">
          Subwikha&apos;s Hub
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full border border-white/40" />
          <span className="relative h-2.5 w-2.5 rounded-full border border-white/40">
            <span className="absolute -right-[3px] -top-[2px] h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
          </span>
        </span>
      </div>

      {/* Banner */}
      <div className="shrink-0 px-3 pt-3">
        <div className="rounded-lg bg-linear-to-br from-[#3a2740] via-[#4a3028] to-[#1c2c40] px-3 py-3.5">
          <p className="font-display text-[0.75rem] leading-tight font-semibold text-white">
            Made to order in Coimbatore
          </p>
          <p className="mt-1 text-[0.55rem] leading-snug text-white/60">
            Personalised gifts, delivered across India
          </p>
          <span className="mt-2.5 inline-block rounded bg-[#d4af37] px-2.5 py-1 text-[0.55rem] font-semibold text-black">
            Shop gifts
          </span>
        </div>
      </div>

      {/* Category chips */}
      <div className="mt-3 flex shrink-0 gap-1.5 overflow-hidden px-3">
        {chips.map((chip, index) => (
          <span
            key={chip}
            className={cn(
              'shrink-0 rounded-full px-2.5 py-1 text-[0.55rem] whitespace-nowrap',
              index === 0 ? 'bg-[#d4af37] font-semibold text-black' : 'bg-white/10 text-white/60',
            )}
          >
            {chip}
          </span>
        ))}
      </div>

      {/* Products */}
      <div className="mt-3 grid min-h-0 flex-1 auto-rows-min grid-cols-2 content-start gap-2 overflow-hidden px-3">
        {products.map((product) => (
          <div key={product.name} className="rounded-md bg-white/[0.05] p-2">
            <div className={cn('aspect-square w-full rounded', product.tone)} />
            <p className="mt-1.5 line-clamp-2 text-[0.58rem] leading-[1.25] font-medium text-white/85">
              {product.name}
            </p>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-[0.6rem] font-semibold text-[#d4af37]">{product.price}</span>
              <span className="grid h-4 w-4 place-items-center rounded-full bg-white/15 text-[0.55rem] leading-none text-white/80">
                +
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Hamper prompt */}
      <div className="mx-3 mb-2.5 mt-2 flex shrink-0 items-center justify-between gap-2 rounded-md bg-white/[0.06] px-2.5 py-2">
        <span className="text-[0.55rem] leading-tight text-white/65">
          Build a hamper, 10% off
        </span>
        <span className="shrink-0 rounded bg-[#d4af37] px-2 py-1 text-[0.55rem] font-semibold text-black">
          Start
        </span>
      </div>

      {/* Bottom navigation */}
      <div className="flex shrink-0 items-center justify-around border-t border-white/10 py-2.5">
        {['Shop', 'Finder', 'Hamper', 'Orders'].map((item, index) => (
          <span
            key={item}
            className={cn(
              'text-[0.55rem]',
              index === 0 ? 'font-semibold text-[#d4af37]' : 'text-white/45',
            )}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

/** A CRM pipeline. An interface concept. */
export function CrmScreen() {
  const columns = [
    { label: 'New', cards: [{ name: 'Asha Textiles', value: '₹85k' }, { name: 'Nova Labs', value: '₹40k' }] },
    { label: 'Proposal', cards: [{ name: 'Keystone Co.', value: '₹120k' }] },
  ]

  return (
    <div className="flex h-full w-full flex-col bg-[#0b1220] text-white">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-3 py-2.5">
        <span className="font-display text-[0.7rem] font-semibold text-white/90">Pipeline</span>
        <ConceptTag />
      </div>

      <div className="flex min-h-0 flex-1 gap-3 p-3">
        {columns.map((column) => (
          <div key={column.label} className="min-w-0 flex-1">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[0.62rem] font-semibold text-white/75">{column.label}</span>
              <span className="text-[0.55rem] text-white/40">{column.cards.length}</span>
            </div>
            <div className="space-y-2">
              {column.cards.map((card) => (
                <div
                  key={card.name}
                  className="rounded-md border border-white/12 bg-white/[0.06] p-2.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 shrink-0 rounded-full bg-brand-400/70" />
                    <span className="truncate text-[0.62rem] font-medium text-white/90">
                      {card.name}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="h-1.5 w-10 rounded-full bg-white/25" />
                    <span className="text-[0.58rem] font-semibold text-brand-300">{card.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/** An HR dashboard. An interface concept. */
export function HrmScreen() {
  const bars = [42, 66, 58, 84, 72, 90, 76]

  return (
    <div className="flex h-full w-full flex-col bg-[#0c1118] text-white">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-3 py-2.5">
        <span className="font-display text-[0.7rem] font-semibold text-white/90">People</span>
        <ConceptTag />
      </div>

      <div className="grid shrink-0 grid-cols-3 gap-2.5 p-3">
        {[
          { label: 'On site', value: '38' },
          { label: 'On leave', value: '4' },
          { label: 'Open roles', value: '6' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-md border border-white/10 bg-white/[0.05] p-2.5">
            <p className="font-display text-[1.1rem] font-bold leading-none text-white">
              {stat.value}
            </p>
            <p className="mt-1.5 text-[0.55rem] text-white/55">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mx-3 flex min-h-0 flex-1 items-end gap-2 rounded-md border border-white/10 bg-white/[0.04] p-3">
        {bars.map((height, index) => (
          <div
            key={index}
            className="flex-1 rounded-t-[3px] bg-linear-to-t from-brand-700 to-brand-400"
            style={{ height: `${height}%`, opacity: 0.5 + index * 0.07 }}
          />
        ))}
      </div>

      <div className="flex shrink-0 items-center justify-between px-3 py-2.5 text-[0.58rem] text-white/50">
        <span>Attendance, last seven days</span>
        <span className="font-semibold text-brand-300">94%</span>
      </div>
    </div>
  )
}

/** An analytics panel. An interface concept. */
export function AnalyticsScreen() {
  return (
    <div className="flex h-full w-full flex-col bg-[#0b1220] text-white">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-3 py-2.5">
        <span className="font-display text-[0.7rem] font-semibold text-white/90">Traffic</span>
        <ConceptTag />
      </div>

      <div className="grid shrink-0 grid-cols-3 gap-2.5 p-3">
        {[
          { label: 'Sessions', value: '12.4k' },
          { label: 'Enquiries', value: '318' },
          { label: 'Conversion', value: '2.6%' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-md border border-white/10 bg-white/[0.05] p-2.5">
            <p className="font-display text-[1rem] font-bold leading-none text-white">{stat.value}</p>
            <p className="mt-1.5 text-[0.55rem] text-white/55">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mx-3 min-h-0 flex-1 rounded-md border border-white/10 bg-white/[0.04] p-3">
        <svg viewBox="0 0 200 70" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="cc-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#65a9dd" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#65a9dd" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 58 C 18 52, 26 40, 42 44 S 66 30, 84 34 S 108 20, 126 26 S 152 12, 172 18 S 190 8, 200 10 L200 70 L0 70 Z"
            fill="url(#cc-area)"
          />
          <path
            d="M0 58 C 18 52, 26 40, 42 44 S 66 30, 84 34 S 108 20, 126 26 S 152 12, 172 18 S 190 8, 200 10"
            fill="none"
            stroke="#65a9dd"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="shrink-0 px-3 py-2.5 text-[0.58rem] text-white/50">
        Enquiries by week, from the form on this site
      </div>
    </div>
  )
}

/** A code editor. An interface concept. */
export function CodeScreen() {
  const lines = [
    { indent: 0, text: "export async function send(form) {", tone: 'text-brand-200' },
    { indent: 1, text: "const payload = validate(form);", tone: 'text-white/75' },
    { indent: 1, text: "if (!payload.ok) return payload;", tone: 'text-white/75' },
    { indent: 1, text: "", tone: '' },
    { indent: 1, text: "await fetch('/api/contact', {", tone: 'text-white/75' },
    { indent: 2, text: "method: 'POST',", tone: 'text-amber-200/85' },
    { indent: 2, text: "headers: { 'Content-Type': 'application/json' },", tone: 'text-amber-200/85' },
    { indent: 2, text: "body: JSON.stringify(payload.data),", tone: 'text-amber-200/85' },
    { indent: 1, text: "});", tone: 'text-white/75' },
    { indent: 0, text: "}", tone: 'text-brand-200' },
  ]

  return (
    <div className="flex h-full w-full flex-col bg-[#0d1117] text-white">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-3 py-2.5">
        <span className="font-display text-[0.7rem] font-semibold text-white/90">api/contact.js</span>
        <ConceptTag />
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-center gap-1 px-3 py-2">
        {lines.map((line, index) => (
          <p
            key={index}
            className={cn('truncate font-mono text-[0.6rem] leading-[1.6]', line.tone)}
            style={{ paddingLeft: `${line.indent * 14}px` }}
          >
            {line.text || ' '}
          </p>
        ))}
      </div>
      <div className="flex shrink-0 items-center justify-between border-t border-white/10 px-3 py-2 text-[0.55rem] text-white/40">
        <span>JavaScript</span>
        <span className="text-brand-300">Node.js</span>
      </div>
    </div>
  )
}

/** A system architecture diagram. An interface concept. */
export function SystemScreen() {
  const layers = [
    { label: 'Browser', detail: 'React interface' },
    { label: 'Server', detail: 'Node.js and Express' },
    { label: 'Data', detail: 'MongoDB' },
  ]

  return (
    <div className="flex h-full w-full flex-col bg-[#0b1220] text-white">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-3 py-2.5">
        <span className="font-display text-[0.7rem] font-semibold text-white/90">Architecture</span>
        <ConceptTag />
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-center gap-2 p-3">
        {layers.map((layer, index) => (
          <div key={layer.label}>
            <div className="flex items-center justify-between rounded-md border border-white/12 bg-white/[0.06] px-3 py-2.5">
              <span className="font-display text-[0.7rem] font-semibold text-white/90">
                {layer.label}
              </span>
              <span className="text-[0.6rem] text-white/50">{layer.detail}</span>
            </div>
            {index < layers.length - 1 ? (
              <div className="flex h-4 items-center justify-center">
                <span className="h-full w-px bg-white/25" />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}

/** An automation flow. An interface concept. */
export function AutomationScreen() {
  const steps = [
    { label: 'Enquiry arrives', tone: 'bg-brand-400' },
    { label: 'Enriched and tagged', tone: 'bg-brand-500' },
    { label: 'Routed to the right person', tone: 'bg-brand-600' },
    { label: 'Follow up drafted', tone: 'bg-brand-700' },
  ]

  return (
    <div className="flex h-full w-full flex-col bg-[#0b1220] text-white">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-3 py-2.5">
        <span className="font-display text-[0.7rem] font-semibold text-white/90">Automation</span>
        <ConceptTag />
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-center p-4">
        {steps.map((step, index) => (
          <div key={step.label} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span className={cn('h-3 w-3 shrink-0 rounded-full', step.tone)} />
              {index < steps.length - 1 ? (
                <span className="my-1 w-px flex-1 bg-white/25" />
              ) : null}
            </div>
            <span className="pt-0.5 text-[0.68rem] text-white/85">{step.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
