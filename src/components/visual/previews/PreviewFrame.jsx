/**
 * The frame a live preview is shown in.
 *
 * The application is laid out at full size and then scaled down, so the
 * proportions, the type sizes and the spacing are the ones the real product
 * uses. The overflow is cropped rather than scrolled, which is what a
 * screenshot does.
 *
 * The content is inert and unclickable, so a visitor cannot try to use a
 * cropped view. The way in is the link around it.
 */
export default function PreviewFrame({ scale = 0.7, children }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-canvas">
      <div
        aria-hidden="true"
        inert
        className="pointer-events-none origin-top-left"
        style={{
          transform: `scale(${scale})`,
          width: `${100 / scale}%`,
        }}
      >
        {children}
      </div>
    </div>
  )
}
