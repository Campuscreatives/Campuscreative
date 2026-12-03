import { cn } from '../../lib/cn.js'

/**
 * Hardware mockups.
 *
 * Real device silhouettes drawn in CSS rather than with images, so they stay
 * sharp at any size, cost nothing to download and can be recoloured. Each
 * one is a real perspective transform on a wrapper, which is what gives the
 * stage its sense of depth.
 *
 * The screens inside them are supplied by the caller, so the same hardware
 * can carry a photograph of a live site or a drawn interface.
 */

const FRAME = 'bg-[#dfe4ec] ring-1 ring-black/10'

/** A browser window: the chrome, the address bar and the page. */
export function BrowserWindow({ children, url, className, tone = 'light' }) {
  return (
    <div
      className={cn(
        'flex h-full w-full flex-col overflow-hidden rounded-[10px] bg-white',
        className,
      )}
    >
      <div
        className={cn(
          'flex shrink-0 items-center gap-1.5 border-b px-3 py-2',
          tone === 'light' ? 'border-line bg-[#f2f5f9]' : 'border-white/10 bg-white/5',
        )}
      >
        <span className="h-2 w-2 rounded-full bg-[#e6a6a0]" />
        <span className="h-2 w-2 rounded-full bg-[#e5c68d]" />
        <span className="h-2 w-2 rounded-full bg-[#a9cba8]" />
        <span
          className={cn(
            'ml-2 flex-1 truncate rounded-md px-2 py-0.5 text-[0.5rem]',
            tone === 'light' ? 'bg-white text-ink-faint' : 'bg-white/10 text-white/60',
          )}
        >
          {url}
        </span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  )
}

/**
 * A laptop, seen slightly from above.
 *
 * The screen sits on a lid, with a base and a trackpad below it. The whole
 * thing is rotated in 3D so it catches the light.
 */
export function Laptop({ children, className, url, rotate = true }) {
  return (
    <div className={cn('relative', className)}>
      {/* Lid */}
      <div
        className="relative overflow-hidden rounded-t-[14px] rounded-b-[6px] bg-[#1b2230] p-[3%] shadow-device"
        style={{ paddingBottom: '7%' }}
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-white">
          {children ?? <BrowserWindow url={url}>{null}</BrowserWindow>}
        </div>
        {/* Camera notch */}
        <span className="absolute left-1/2 top-[1.5%] h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-white/25" />
      </div>

      {/* Base */}
      <div
        className="relative mx-auto h-[2.2%] w-[104%] rounded-b-[10px] bg-gradient-to-b from-[#e8ecf2] to-[#b9c1cd] shadow-[0_18px_30px_-18px_rgb(7_15_28/0.6)]"
        aria-hidden="true"
      >
        <span className="absolute left-1/2 top-0 h-full w-[14%] -translate-x-1/2 rounded-b-[4px] bg-[#d3dae3]" />
      </div>
    </div>
  )
}

/** A phone, with a dynamic island and a soft screen glow. */
export function Phone({ children, className, rotate = true }) {
  return (
    <div
      className={cn(
        'relative rounded-[2rem] bg-[#141a24] p-[3px] shadow-device-deep',
        className,
      )}
    >
      <div className="relative aspect-[9/19] overflow-hidden rounded-[1.85rem] bg-white">
        {children}
        {/* Dynamic island */}
        <span className="absolute left-1/2 top-[0.9%] h-[2.6%] w-[24%] -translate-x-1/2 rounded-full bg-[#0a0e15]" />
      </div>
    </div>
  )
}

/** A tablet, for the moments a phone is too small and a laptop too big. */
export function Tablet({ children, className, url }) {
  return (
    <div className={cn('relative rounded-[1.4rem] bg-[#141a24] p-[3px] shadow-device', className)}>
      <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-white">
        {children ?? <BrowserWindow url={url}>{null}</BrowserWindow>}
      </div>
    </div>
  )
}

/**
 * The stage the devices sit on.
 *
 * A single perspective context for everything inside, so a laptop and a
 * phone placed side by side share the same vanishing point and read as one
 * physical arrangement rather than two separate pictures.
 */
export function DeviceStage({ children, className, rotate = true }) {
  return (
    <div
      className={cn('relative w-full', className)}
      style={{ perspective: '1800px', perspectiveOrigin: '50% 42%' }}
    >
      <div
        className="relative w-full"
        style={{
          transform: rotate ? 'rotateX(11deg) rotateY(-9deg)' : undefined,
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </div>
    </div>
  )
}
