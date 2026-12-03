import { cn } from '../../lib/cn.js'

/**
 * Miniature interface previews for the demo concepts.
 *
 * Each one is drawn in CSS so it is sharp at any size and costs nothing to
 * download. They show the shape of the concept rather than a photograph of
 * something that does not exist, and the card carrying them is always
 * badged "Demo concept".
 */

function Chrome({ url, children }) {
  return (
    <div className="flex h-full w-full flex-col bg-white">
      <div className="flex shrink-0 items-center gap-1.5 border-b border-line bg-[#f2f5f9] px-2.5 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#e6a6a0]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#e5c68d]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#a9cba8]" />
        <span className="ml-1.5 flex-1 truncate rounded bg-white px-1.5 py-0.5 text-[0.5rem] text-ink-faint">
          {url}
        </span>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  )
}

/** Verdant, a produce box subscription store. */
function GroceryPreview() {
  const boxes = [
    { name: 'Root veg', price: '₹540', tone: 'bg-[#dbe7d3]' },
    { name: 'Leafy', price: '₹480', tone: 'bg-[#cfe3d6]' },
    { name: 'Mixed', price: '₹620', tone: 'bg-[#e6dfc9]' },
  ]

  return (
    <Chrome url="verdant.example">
      <div className="h-full bg-[#fbfaf6] p-2.5">
        <div className="flex items-center justify-between">
          <span className="font-display text-[0.75rem] font-bold tracking-[-0.02em] text-[#2f4a2c]">
            Verdant
          </span>
          <span className="h-3 w-3 rounded-full border border-[#2f4a2c]/30" />
        </div>

        <p className="mt-1.5 text-[0.6rem] font-semibold text-[#2f4a2c]">This week&apos;s boxes</p>

        <div className="mt-1.5 grid grid-cols-3 gap-2">
          {boxes.map((box) => (
            <div key={box.name} className="rounded-md bg-white p-1.5 shadow-sm">
              <div className={cn('aspect-[16/10] w-full rounded', box.tone)} />
              <p className="mt-1 text-[0.55rem] font-medium text-[#2f4a2c]">{box.name}</p>
              <p className="text-[0.55rem] font-semibold text-[#4f7a4a]">{box.price}</p>
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between rounded-md bg-[#2f4a2c] px-2 py-1.5">
          <span className="text-[0.55rem] text-white/80">Subscribe weekly</span>
          <span className="rounded bg-white/90 px-1.5 py-0.5 text-[0.5rem] font-semibold text-[#2f4a2c]">
            Start
          </span>
        </div>
      </div>
    </Chrome>
  )
}

/** Northbound, a speciality coffee roaster. */
function CoffeePreview() {
  const origins = [
    { name: 'Chikmagalur', note: 'Cocoa, orange peel' },
    { name: 'Washed Yirgacheffe', note: 'Jasmine, lemon' },
  ]

  return (
    <Chrome url="northbound.example">
      <div className="h-full bg-[#f6f1e9] p-3">
        <div className="flex items-center justify-between">
          <span className="font-display text-[0.8rem] font-bold tracking-[0.1em] text-[#3b2f24] uppercase">
            Northbound
          </span>
          <span className="text-[0.5rem] text-[#3b2f24]/50">Shop · Origins · Brew</span>
        </div>

        <p className="mt-2.5 font-display text-[0.95rem] leading-[1.1] font-bold text-[#3b2f24]">
          Where every bean comes from
        </p>
        <p className="mt-1 text-[0.55rem] leading-snug text-[#3b2f24]/55">
          Two lots on the bench this week, roasted on Tuesdays.
        </p>

        <div className="mt-2.5 space-y-1.5">
          {origins.map((origin) => (
            <div
              key={origin.name}
              className="flex items-center justify-between rounded-md bg-white px-2 py-1.5"
            >
              <span className="text-[0.58rem] font-semibold text-[#3b2f24]">{origin.name}</span>
              <span className="text-[0.55rem] text-[#3b2f24]/55">{origin.note}</span>
            </div>
          ))}
        </div>

        <div className="mt-2.5 rounded-md border border-[#3b2f24]/15 bg-white/60 px-2 py-1.5">
          <p className="text-[0.55rem] font-semibold text-[#3b2f24]">Brew guide</p>
          <p className="mt-0.5 text-[0.5rem] text-[#3b2f24]/50">Three recipes, one for each roast</p>
        </div>
      </div>
    </Chrome>
  )
}

/** Ember and Ash, a wood fired restaurant. */
function RestaurantPreview() {
  const dishes = [
    { name: 'Sourdough, cultured butter', price: '₹320' },
    { name: 'Ember chicken, charred lemon', price: '₹640' },
    { name: 'Burnt honey cheesecake', price: '₹420' },
  ]

  return (
    <Chrome url="emberandash.example">
      <div className="h-full bg-[#17120f] p-3 text-[#f0e3d2]">
        <div className="flex items-center justify-between">
          <span className="font-display text-[0.78rem] font-bold tracking-[0.12em] uppercase">
            Ember &amp; Ash
          </span>
          <span className="text-[0.5rem] text-[#f0e3d2]/45">Menu · Book</span>
        </div>

        <p className="mt-2.5 text-[0.55rem] tracking-[0.16em] text-[#c98f4e]/80 uppercase">
          From the fire
        </p>

        <div className="mt-2 space-y-1.5">
          {dishes.map((dish) => (
            <div key={dish.name} className="flex items-baseline gap-1.5">
              <span className="text-[0.58rem] text-[#f0e3d2]/90">{dish.name}</span>
              <span className="h-px flex-1 translate-y-[-3px] bg-[#f0e3d2]/20" />
              <span className="text-[0.58rem] font-semibold text-[#c98f4e]">{dish.price}</span>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-md bg-[#c98f4e] px-2 py-1.5">
          <span className="text-[0.55rem] font-semibold text-[#17120f]">Book a table</span>
          <span className="text-[0.5rem] text-[#17120f]/70">Fri, 8pm</span>
        </div>
      </div>
    </Chrome>
  )
}

/** Atlas Freight, a logistics portal with shipment tracking. */
function FreightPreview() {
  const stops = [
    { label: 'Picked up', done: true },
    { label: 'In transit', done: true },
    { label: 'Out for delivery', done: true },
    { label: 'Delivered', done: false },
  ]

  return (
    <Chrome url="atlasfreight.example">
      <div className="h-full bg-[#f2f6fb] p-3">
        <div className="flex items-center justify-between">
          <span className="font-display text-[0.75rem] font-bold tracking-[-0.02em] text-[#123a63]">
            Atlas Freight
          </span>
          <span className="rounded bg-[#123a63] px-1.5 py-0.5 text-[0.48rem] font-semibold text-white">
            Track
          </span>
        </div>

        <div className="mt-2 rounded-md bg-white px-2.5 py-2">
          <p className="text-[0.52rem] text-[#123a63]/50">Shipment</p>
          <p className="mt-0.5 font-display text-[0.7rem] font-bold text-[#123a63]">
            ATL-40218
          </p>
        </div>

        <div className="mt-2 space-y-0">
          {stops.map((stop, index) => (
            <div key={stop.label} className="flex gap-2">
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    'h-2 w-2 rounded-full',
                    stop.done ? 'bg-[#2f7fd4]' : 'border border-[#2f7fd4]/40 bg-white',
                  )}
                />
                {index < stops.length - 1 ? (
                  <span
                    className={cn(
                      'w-px flex-1',
                      stop.done ? 'bg-[#2f7fd4]/40' : 'bg-[#123a63]/12',
                    )}
                  />
                ) : null}
              </div>
              <span
                className={cn(
                  'pb-2 text-[0.58rem]',
                  stop.done ? 'font-medium text-[#123a63]' : 'text-[#123a63]/45',
                )}
              >
                {stop.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  )
}

const PREVIEWS = {
  'demo-verdant-grocery': GroceryPreview,
  'demo-northbound-coffee': CoffeePreview,
  'demo-ember-and-ash': RestaurantPreview,
  'demo-atlas-freight': FreightPreview,
}

/**
 * The preview for a demo concept.
 *
 * Falls back to a neutral tile if a concept has no preview of its own, so a
 * new concept can be added without touching this file.
 */
export default function DemoPreview({ slug, title }) {
  const Preview = PREVIEWS[slug]

  if (!Preview) {
    return (
      <div className="grid h-full w-full place-items-center bg-brand-900">
        <span className="font-display text-3xl font-extrabold text-white/25">
          {(title ?? '')
            .split(' ')
            .slice(0, 2)
            .map((word) => word[0])
            .join('')
            .toUpperCase()}
        </span>
      </div>
    )
  }

  return <Preview />
}
