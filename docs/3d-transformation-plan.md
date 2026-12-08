# 3D transformation: audit and plan

## Audit

**Stack.** Vite 6, React 19.3, React Router 7, Tailwind 4, Motion 12. Client-rendered SPA on Vercel with one serverless function (`api/contact.js`, Resend).

**Routes.** `/`, `/services`, `/services/:slug` (10), `/portfolio`, `/portfolio/:slug`, `/about`, `/pricing`, `/blog`, `/blog/:slug`, `/contact`, two legal pages, 404, and three full-screen demos (`/demo/api|crm|hrm`).

**Brand.** Navy `#102C50`, blue `#245B91`, light blue `#65A9DD`, grey canvas. Bricolage Grotesque and Inter. Badge logo in use; a vector CC mark also exists in `src/brand/CCMark.jsx`.

**Content.** One real client project (Subwikha's Hub) with seven real screenshots, four labelled demo concepts, ten services.

**Baseline build (gzip).** App 150.7 KB, Motion 34.7 KB, React 18.0 KB, CSS 16.3 KB.

**Problems found.**
- `favicon.svg` is 467 KB (an embedded 512px PNG) and `favicon.png` is 237 KB.
- Home page and About say "six" services; there are ten.
- Canonical URLs use `campuscreatives.in`, but that host 308-redirects to `www.`. Not changed here: it needs an owner decision (flip the Vercel primary domain, or change `SITE_URL`).

## Plan

| Area | Approach |
| --- | --- |
| Home hero + story | One React Three Fiber canvas, sticky across hero and five chapters; GSAP ScrollTrigger drives the camera. |
| Phones, tablets | Smaller 3D hero (fewer particles, no shadow map); existing CSS scroll story. |
| No WebGL / reduced motion | Existing CSS device hero and story. |
| Services | One shared offscreen renderer paints a unique object into each card; animates only on hover/focus. |
| Portfolio | CSS 3D tilt, scroll-linked perspective, hover-scroll of real screenshots. |
| About | Layered CSS 3D type tied to scroll. |
| Process | Discover, Strategize, Design, Develop, Launch, Grow on a perspective track, advanced by scroll. |
| Contact | Lazy instanced-tile scene behind the page hero. Form logic untouched. |

**Dependencies.** `three`, `@react-three/fiber`, `gsap`. No drei or post-processing: the few helpers needed ship with three.

**Assets.** Geometry is generated in code, so there are no GLB downloads, Draco or KTX2. Reflections come from a generated studio environment map, not a downloaded HDRI. Depth of field is approximated with fog and soft bokeh.

**Risks.** Bundle weight (three is large: lazy load only), WebGL context limits (at most two live), sticky layout under route transitions (use CSS sticky, not ScrollTrigger pin), GPU memory (dispose on unmount).
