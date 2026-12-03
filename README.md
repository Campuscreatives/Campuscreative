# CampusCreatives — Website

Multi-page marketing website for **CampusCreatives**, a website and custom software studio
based in Coimbatore, Tamil Nadu, working with clients across India and worldwide. Built
with React, Vite, Tailwind CSS v4, React Router and Motion.

- **Domain:** https://campuscreatives.in
- **Positioning:** From Coimbatore to the World.
- **Founder:** Hemalekha — MERN Stack developer
- **Stack:** React 19 · Vite 6 · Tailwind CSS 4 · React Router 7 · Lucide React 1.x · Motion 12 · Resend
- **Deploy target:** Vercel (SPA + a serverless function for the contact form)

---

## 1. Getting started

```bash
npm install          # install dependencies
npm run dev          # start the dev server at http://localhost:5173
```

`npm run dev` will fail with `'vite' is not recognized` if dependencies have not been
installed yet — run `npm install` first.

### All commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Generates `sitemap.xml`, then produces the production build in `dist/` |
| `npm run preview` | Serves the production build locally to verify it |
| `npm run sitemap` | Regenerates `public/sitemap.xml` from the content data files |
| `npm run og` | Renders `public/og-cover.png` (1200×630) and `public/apple-touch-icon.png` (180×180) |
| `npm run logos` | Reports on every logo file in `public/logo/` — dimensions, alpha, dominant colour |
| `npm run logos:prepare` | Generates transparent, WebP and favicon-sized derivatives of those logos |

---

## 2. Environment variables

There are two separate groups, and the split matters.

### Frontend (public)

Set in `.env` locally, and in Vercel under **Settings → Environment Variables**.

| Variable | Purpose | Required? |
|---|---|---|
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 (format `G-XXXXXXXXXX`) | No — analytics stays completely off without it |

**Analytics and consent.** Nothing loads until this variable is set, and even then a
short notice asks the visitor first. Their answer is remembered in `localStorage` under
`cc-analytics-consent`. Declining means the analytics code is never loaded at all, so
you are not sending anything to Google without permission. Page views are sent by hand
on each route change, with automatic page views switched off in the config call, so a
single navigation is never counted twice.

### Server only (never reaches the browser)

Set **only** in Vercel's environment. Never put these in `.env` and never prefix them
with `VITE_`.

| Variable | Purpose | Required? |
|---|---|---|
| `RESEND_API_KEY` | Resend API key, from <https://resend.com/api-keys> | Yes, for the contact form |
| `RESEND_FROM_EMAIL` | The verified sender, e.g. `CampusCreatives <info@campuscreatives.in>` | Yes |
| `CONTACT_TO_EMAIL` | Where enquiries are delivered. Defaults to `info@campuscreatives.in` | No |

> The Resend key lives only inside the `/api/contact` function's server environment.
> It is never bundled into the browser code and can never be read by a visitor.

### Resend setup

1. Create an account at <https://resend.com> and add a **domain** — `campuscreatives.in`.
2. Resend gives you DNS records. Add them at your domain registrar. Verification usually
   completes within minutes, occasionally a few hours.
3. Create an **API key** and copy it into `RESEND_API_KEY` in Vercel.
4. Set `RESEND_FROM_EMAIL` to an address on the verified domain, e.g.
   `CampusCreatives <info@campuscreatives.in>`.
5. Deploy, then send a test enquiry from `/contact` to confirm real delivery.

Until `RESEND_API_KEY` and `RESEND_FROM_EMAIL` are set, the endpoint responds `503` and
the form shows an honest "not connected yet" message with WhatsApp and email
fallbacks. **It never displays a success it did not produce.**

### DNS records Resend needs

Resend shows the exact values for your account on the Domains page. The shape of them is:

| Type | Name | Value | What it does |
|---|---|---|---|
| `TXT` | `resend._domainkey` | `p=MIGf...` (Resend's value) | **SPF**, authorises Resend to send as the domain |
| `TXT` | `resend._domainkey` | `p=MIGf...` (a second value) | **DKIM**, signs each message so receivers can verify it |
| `MX` | `send` | `feedback-smtp.us-east-1.amazonses.com` | Feedback loop, so bounces and complaints reach Resend |
| `TXT` | `send` | `v=spf1 include:amazonses.com ~all` | SPF for the sending subdomain |

Notes:

- Both `TXT` records share the name `resend._domainkey`. That is normal and they are
  published as two separate values under the same name.
- **SPF** says which servers may send as `@campuscreatives.in`. **DKIM** signs each
  message so the receiver can tell it really came from you. Gmail and Outlook are strict
  about both.
- Keep only **one** SPF record on a domain. If you already have one, merge the
  `include:amazonses.com` part into it rather than adding a second.
- If you use a DMARC record, start it at `p=none` and move to `p=quarantine` and then
  `p=reject` once you are confident every legitimate message passes.
- Set the sending subdomain to `send` rather than the root domain. That keeps a
  reputation problem on the transactional mail away from anything you send by hand.
- Resend's own dashboard shows a green tick per record once it verifies. Until then,
  delivery to Gmail often lands in spam.

**What is needed from you:** the Resend API key, a verified `campuscreatives.in`
domain with the records above, and `RESEND_FROM_EMAIL` and `CONTACT_TO_EMAIL` set in
Vercel. The key is never written into the repository and never reaches the browser.

---

## 3. Contact form architecture

The form does not talk to Resend from the browser. It POSTs to our own endpoint:

```
Browser  ──POST /api/contact──▶  Vercel serverless function  ──▶  Resend  ──▶  info@campuscreatives.in
```

- `api/contact.js` — the serverless function. Validates the payload, applies the spam
  checks, and sends the email from the server with `reply_to` set to the visitor's
  address.
- `src/components/forms/ContactForm.jsx` — the client. Validation, loading, success and
  error states.
- `src/data/countries.js` — the country list, grouped by region, with each country's
  international dialling code.

**International enquiries.** The form asks for a country and a phone number. The
dialling code is shown as a fixed prefix next to the phone field, so it cannot be
mistyped or left out, and the full international number is assembled on submit. The
country and the assembled number are both validated on the server and both appear in
the delivered email, so an enquiry from any market reaches us in a form we can read.

**Spam protection** (applied on both sides): a hidden honeypot field, a minimum
completion time, server-side field validation, payload length caps, and a rate limit of
5 requests per 10 minutes per IP.

The rate limiter is in-memory, which is a deterrent rather than a hard guarantee —
serverless instances are ephemeral. For a hard limit, add Vercel WAF rules or use a
shared store.

---

## 4. Brand identity

### The CC monogram — "The Linked Crescents"

One continuous stroke that resolves into two connected C forms. A large C sweeps in from
the upper right, opens to the right, and travels counter-clockwise around the top, left
and bottom before arriving at the optical centre. From that shared joint the stroke
continues into a smaller C that opens the opposite way, over its top, down its right side
and around to a free, open tail at the lower left.

Both arcs share the exact same coordinate at the joint, so the two C forms read as a
single ribbon handing over from one curve to the next — a chain link, a URL path and a
creative partner in one gesture.

| Geometry | Value |
|---|---|
| ViewBox | `0 0 100 100` |
| Arc 1 | centre `(36, 36)`, radius `21`, gap centred on +x |
| Arc 2 | centre `(62, 62)`, radius `15.77`, gap centred on −x |
| Joint | `(50.85, 50.85)` — shared by both arcs |
| Stroke | `13`, round caps |

Source: `src/brand/CCMark.jsx`. The same path is exported as static SVG in
`public/brand/`.

### Lockups

| Component | File | Use |
|---|---|---|
| `LogoHorizontal` | `src/brand/LogoLockup.jsx` | Navigation, headers, email signatures |
| `LogoStacked` | `src/brand/LogoLockup.jsx` | Posters, social posts, business cards |
| `LogoMonogram` | `src/brand/LogoLockup.jsx` | Favicon, app tile, avatar |
| `Wordmark` | `src/brand/Wordmark.jsx` | Wordmark on its own |
| `LogoReveal` | `src/brand/LogoMotion.jsx` | Full 3.4s brand reveal |
| `LogoIntro` | `src/brand/LogoMotion.jsx` | 1.4s social intro |
| `LogoLoop` | `src/brand/LogoMotion.jsx` | Small looping web animation |
| `LogoLoader` | `src/brand/LogoMotion.jsx` | Website loading animation |

All of them honour `prefers-reduced-motion` and fall back to a static lockup.

### Static exports

| File | Purpose |
|---|---|
| `public/brand/cc-mark.svg` | The CC mark, navy, transparent background |
| `public/brand/cc-mark-dark.svg` | The CC mark, white, for dark backgrounds |
| `public/brand/cc-mark-mono.svg` | Single-colour, for print |
| `public/brand/cc-monogram.svg` | The CC mark inside a navy tile |
| `public/brand/cc-instagram.svg` | 1:1, circular-safe profile icon |
| `public/brand/brand-sheet.svg` | The full brand presentation board |
| `public/brand/badge-monogram.png` | The original badge, square, transparent |
| `public/brand/badge-horizontal.png` | The original badge, wide, transparent |
| `public/favicon.png` | Browser tab icon — the badge, 512px |
| `public/favicon.svg` | Browser tab icon — the badge, self-contained SVG |

### Which logo the site shows

The website runs on the **original CampusCreatives badge artwork**. The CC
"Linked Crescents" identity is kept as a complete alternative, switched with one
value in `src/config/site.js`:

```js
export const LOGO_SOURCE = 'badge'   // 'badge' | 'identity'
```

| Value | Navbar & footer | Favicon | Loading animation | Instagram |
|---|---|---|---|---|
| `'badge'` | The badge on a navy tile + the name beside it | The badge on a navy tile | Badge fades and scales in | The badge |
| `'identity'` | The vector CC mark + live-text wordmark | The CC mark | Both arcs draw in | The badge |

In `'badge'` mode the badge always sits on a **navy tile**. The badge artwork is
cream, and a cream disc on a white navbar all but disappears — the tile gives
it strong contrast in the navbar, in the browser tab, and on the dark footer
alike. The readable "CampusCreatives" name sits beside the mark, because the
retro script inside the badge is illegible below about 40px.

The badge is raster artwork, so its loading animation preserves the original
image exactly and animates only its entrance.

**The badge files are generated, then committed.** `npm run logos:prepare`
exports them from `public/logo/` into `public/brand/`, and `npm run og` renders
the favicon, the Apple touch icon and the social preview card from the same
source. Run `npm run og` before committing so the deployed site has them — it
runs both steps for you.

### Colour

| Name | Hex | Use |
|---|---|---|
| Navy | `#102C50` | Primary. The anchor of the identity |
| Blue | `#245B91` | Secondary. Carries the second half of the wordmark |
| Accent | `#65A9DD` | Highlights and the accent rule — graphics only |
| Light blue | `#DCEBFA` | Tints, chips, soft fills |
| Canvas | `#F5F8FC` | Page background |
| White | `#FFFFFF` | Paper |

The full ramp lives in `src/index.css` under `@theme` and is mirrored in
`src/brand/tokens.js` for inline SVG work.

Text contrast on white: ink `#14243A` 16.1:1 · blue `#245B91` 7.1:1 ·
ink-soft `#4D5F75` 6.5:1 · ink-faint `#62748A` 4.8:1.

### Typography

- **Display / wordmark — Bricolage Grotesque.** An editorial grotesque with real
  character that still holds up at navigation size. Variable axes `opsz 12–96`,
  `wght 600–800`. Tracking −0.03em.
- **Body / UI — Inter.** Neutral, highly legible, pairs without competing.

Both load in a single Google Fonts request.

### The existing retro badges

`public/logo/` holds two original PNG assets. **They are unchanged** and are not used by
the website — the site runs on the new vector identity. The circular
`Campus Creatives Retro Tech Badge` is the chosen **Instagram profile image**.

To use it:

```bash
npm run logos:prepare
```

This writes `public/brand/instagram-profile.png` (512×512) and
`public/brand/instagram-profile.webp`. Upload the PNG as your Instagram profile
picture.

The same command also produces, for every file in `public/logo/`:

- a transparent-background PNG (the cream field is removed with a feathered edge)
- a WebP at roughly a third of the size
- favicon and app-icon sizes at 32, 180, 192 and 512 px

All derivatives go to `public/logo/derived/`. **The originals are never modified.**

Run `npm run logos` first to see dimensions, colour type, alpha channel and dominant
colour for each file.

---

## 5. Content you need to add

All copy lives in `src/data/`. You can edit it without touching any component code.

| File | What to change |
|---|---|
| `src/data/services.js` | The eight service areas — copy, features, FAQs, timeline |
| `src/data/portfolio.js` | **Add your real completed projects** (see below) |
| `src/data/blog.js` | The five articles, all reviewed and marked `reviewed: true` |
| `src/data/testimonials.js` | **Add real customer reviews** — the homepage switches to the testimonial grid automatically. Until then the "Our commitment" section stands in |
| `src/config/site.js` | Contact details, social links, nav, CTA labels |
| `src/config/legal.js` | **The legal details still to confirm** — the legal pages list anything outstanding |
| `src/data/whyUs.js` | The six "Why choose us" strengths |
| `src/data/commitments.js` | The "Our commitment" section (stands in for testimonials) |
| `src/data/countries.js` | The country list and dialling codes used by the enquiry form |

### Service areas

Eight. The order they are presented in is set by `SERVICE_ORDER` in
`src/data/services.js`, so the site talks about them from the storefront the customer sees
through to the systems behind it.

| Slug | Title |
|---|---|
| `website-development` | Website Development |
| `ecommerce-development` | E-commerce Development |
| `mern-stack-development` | MERN Stack Development |
| `crm-development` | CRM Development |
| `hrm-development` | HRM Development |
| `custom-software-development` | Custom Software Development |
| `ai-integration-automation` | AI Integration and Automation |
| `digital-solutions` | Digital Solutions |

Every older slug still resolves. `vercel.json` carries permanent redirects from the nine
original services and from `seo-digital-services` to the service that now covers it, so
old links and old search results keep working.

### The portfolio

**Subwikha's Hub** is published as a confirmed project — Website Development category,
React + Vite, live at <https://subwikha.campuscreatives.in/>.

Its description, the list of features implemented and screenshots are still being
confirmed, so the entry carries `pendingDetails: true`. That renders a "write-up in
progress" badge on the card and a short honest note on the detail page. Once you have
the details, fill them in and remove the flag.

To publish another project, append to the `projects` array in `src/data/portfolio.js`:

```js
{
  slug: 'your-project-slug',
  title: 'Project Name',
  description: 'One or two sentences on what it is and what it does.',
  category: 'Website Development',     // must match a category in PORTFOLIO_CATEGORIES
  tech: ['React', 'Node.js', 'MongoDB'],
  image: '/projects/your-project-slug.jpg',   // 1200x800 recommended
  url: 'https://example.com',                  // live site
  year: '2026',
  role: 'Design & Development',
  highlights: ['What it does', 'What it solved'],
  pendingDetails: false,
  isDemo: false,
}
```

Real projects appear in the grid and filters automatically. Demo concepts live in the
separate `demoProjects` array and are always badged "Demo concept" — they can never be
mistaken for client work.

### Blog articles

The five articles in `src/data/blog.js` were drafted with AI assistance, then edited by
hand. Each one has been read through for grammar, spelling, tone, accuracy, search
intent, heading order and internal links, and each is marked `reviewed: true`.

They are still our drafts rather than a copywriter's. If a claim in one of them does not
match how you would put it, change the wording and leave the flag where it is.

### Legal pages

`src/pages/PrivacyPolicy.jsx` and `src/pages/TermsAndConditions.jsx` need four details
that only you can confirm:

| Detail | Where it appears |
|---|---|
| The registered legal name of the business | Privacy Policy section 1, Terms section 1 |
| The country and state of registration | Privacy Policy section 1, Terms section 1 |
| The governing law and jurisdiction | Terms section 11 |
| The free support window after launch | Terms section 8 |

They live in `src/config/legal.js`. Fill them in there and the pages pick them up. Until
they are filled in, the pages show a short list of what is outstanding rather than a
bracketed placeholder or a guess, and `LEGAL_PENDING` keeps track of what is still
missing.

Have a qualified adviser review both documents before your business relies on them.

The privacy policy already covers the contact form's real data flow — what is collected,
that it is transmitted to our own server, and that Resend is the processor that delivers
it to our inbox.

---

## 6. Social preview image

Facebook, WhatsApp, LinkedIn and X do not render SVG preview images, so a PNG has to be
generated.

```bash
npm run og
```

This writes `public/og-cover.png` (1200×630), `public/apple-touch-icon.png` (180×180,
rendered from `favicon.svg`) and `public/og-cover.svg`. Edit `scripts/og-template.svg` to
change the design, then re-run.

---

## 7. SEO

Implemented in `src/config/seo.js` and `src/hooks/useSeo.js`:

- Unique title and meta description per page
- Canonical URLs, Open Graph and Twitter card tags
- `Organization` + `WebSite` + `ProfessionalService` schema sitewide (the local
  business schema carries the Coimbatore location), `Service` + `FAQPage` on service
  pages, `Article` on blog posts, `BreadcrumbList` in the navigation trail
- `public/sitemap.xml` (regenerated on every build) and `public/robots.txt`
- Semantic HTML, a single `h1` per page, and a logical heading order
- Descriptive `alt` text on every image

---

## 8. Version control

The folder is not yet a git repository. From `c:\Users\HEMA\OneDrive\Desktop\campus`:

```bash
git init
git add .
git commit -m "Initial CampusCreatives website"
git branch -M main
git remote add origin https://github.com/<your-username>/campuscreatives.git
git push -u origin main
```

`.gitignore` already excludes `node_modules`, `dist`, `.env` and the generated image
files.

---

## 9. Deployment to Vercel

`vercel.json` is already configured: the SPA rewrite excludes `/api/` so the serverless
function keeps working, and every other route falls back to `index.html` so direct
navigation and page refreshes work. It also carries permanent redirects from the nine
original service slugs to the six new service areas.

### Via the Vercel dashboard

1. Push this project to a Git repository (see section 8).
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically. Keep:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Add the environment variables from section 2 — **all** of them, including the
   server-only Resend ones — for both Production and Preview.
5. Click **Deploy**.

### Via the Vercel CLI

```bash
npm i -g vercel
vercel
vercel --prod
```

### Auto-deploy via GitHub Actions (recommended)

`.github/workflows/deploy.yml` deploys on every push to `main`. It authenticates
with a **token** rather than a user session, so it is unaffected by Vercel's
commit-author check — which is what blocks auto-deploys on a private repository
under the Hobby plan.

**One-time setup.** In GitHub → your repo → **Settings → Secrets and variables
→ Actions**:

*Secrets* tab — add:

| Name | Value |
|---|---|
| `VERCEL_TOKEN` | a token from <https://vercel.com/account/tokens> |
| `VERCEL_ORG_ID` | `orgId` in `.vercel/project.json` (after `npx vercel link`) |
| `VERCEL_PROJECT_ID` | `projectId` in `.vercel/project.json` |

*Variables* tab — add:

| Name | Value |
|---|---|
| `DEPLOY_ENABLED` | `true` |
| `VITE_GA_MEASUREMENT_ID` | your GA4 ID, or leave empty |

`DEPLOY_ENABLED` exists because the `secrets` context is not permitted in a
step-level `if`. Until it is set, the workflow still runs the build — so a
broken build is caught — but skips the deployment, and the run explains why.

### Connecting the domain

1. In Vercel: **Settings → Domains → Add**, then enter `campuscreatives.in`.
2. Vercel shows the required DNS records. At your domain registrar, add:
   - `A` record → `76.76.21.21` (or the `cname.vercel-dns.com` CNAME Vercel gives you)
   - `www` → `cname.vercel-dns.com`
3. Add `www.campuscreatives.in` as a second domain and redirect one to the other.
4. SSL is issued automatically by Vercel once DNS propagates.

### Subdomains

`subwikha.campuscreatives.in` is a separate Vercel project. Add it as its own domain in
that project, with an `A` record pointing at `76.76.21.21`.

### Other hosts

Any static host works for the frontend. Build with `npm run build` and serve `dist/`
with a fallback to `index.html`. Note that the contact form needs a Node serverless
runtime for `/api/contact` — on a purely static host, use a provider that supports
functions (Vercel, Netlify, Cloudflare Pages) or point the form at an external service.

---

## 10. Project structure

```
campuscreatives/
├── api/
│   └── contact.js            Vercel serverless function → Resend
├── public/
│   ├── brand/                cc-mark, cc-mark-dark, cc-mark-mono, cc-monogram,
│   │                         cc-instagram, brand-sheet, instagram-profile
│   ├── logo/                 the two original retro badges (never modified)
│   │   └── derived/          ← generated
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml           ← generated
├── scripts/
│   ├── generate-sitemap.mjs
│   ├── generate-og.mjs
│   ├── og-template.svg
│   ├── logo-assets.mjs       inspect + optimise the original logo assets
│   ├── screenshot.mjs        real screenshots of a live site, via Chrome
│   └── optimise-shots.mjs    converts the screenshots to WebP
├── src/
│   ├── brand/                CCMark, Wordmark, LogoLockup, LogoMotion, tokens
│   ├── components/
│   │   ├── forms/            ContactForm
│   │   ├── layout/           Navbar, Footer, Layout, PageHero, LegalPage,
│   │   │                     PageTransition, ScrollToTop, Analytics
│   │   ├── sections/         Homepage sections
│   │   ├── shared/           ServiceCard, ProjectCard, BlogCard, ProjectExplorer,
│   │   │                     FaqAccordion, Breadcrumbs, Logo, BrandIcons
│   │   ├── ui/               Button, Card, Container, Section, SectionHeading,
│   │   │                     Badge, Reveal, Field, Magnetic
│   │   └── visual/           DeviceFrame and Screens, the mockups
│   ├── config/               site.js (brand + nav), env.js (env access), seo.js,
│   │                         legal.js (what is still to be confirmed)
│   ├── data/                 services, portfolio, blog, testimonials, process,
│   │                         whyUs, commitments, faq, countries
│   ├── hooks/                useSeo
│   ├── lib/                  cn.js, links.js
│   ├── pages/                13 routes
│   ├── App.jsx               routes + code splitting
│   └── main.jsx              entry point
└── vercel.json
```

### The mockups

`src/components/visual/` holds the device hardware and the screens that go in it.

- `DeviceFrame.jsx` draws a laptop, a phone and a tablet in CSS, with a shared
  perspective so they sit in one arrangement. No image downloads, sharp at any size.
- `Screens.jsx` holds what appears on the screens. The storefront screens are built
  from the **real** Subwikha's Hub catalogue, so the product names and prices are the
  ones customers pay. Everything else is a drawn interface and carries a visible
  **Concept** tag, so it can never be mistaken for a screenshot of a live client system.

`npm run screenshot` captures the real site for the portfolio:

```bash
node scripts/screenshot.mjs "https://subwikha.campuscreatives.in/" "out.png" 1440 --height=1100
node scripts/optimise-shots.mjs
```

It drives Chrome over the DevTools protocol, so it can dismiss overlays such as the
welcome modal before capturing, and it can click through to a page first. See the
comments at the top of `scripts/screenshot.mjs` for the full set of options.

### Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/services` | Services overview |
| `/services/:slug` | Individual service (8 pages) |
| `/portfolio` | Portfolio with scope and category filters |
| `/portfolio/:slug` | Project detail |
| `/about` | About |
| `/pricing` | Pricing & quotation |
| `/blog` | Blog listing with search and categories |
| `/blog/:slug` | Article |
| `/contact` | Contact with the enquiry form |
| `/privacy-policy` | Privacy policy |
| `/terms-and-conditions` | Terms and conditions |
| `/demo/api` | Product demo — API explorer |
| `/demo/crm` | Product demo — CRM workspace |
| `/demo/hrm` | Product demo — HRM workspace |
| `/*` | Custom 404 |
| `/api/contact` | Serverless function (not a page) |

### The product demos

The three demo routes are working applications, not screenshots. They are built
in `src/demos/` and share a small design system in `src/demos/shared/`:

- `shared/DemoShell.jsx` — the full-screen application shell (fixed navy
  sidebar, top bar, content region)
- `shared/ui.jsx` — panels, stat cards, status pills, tables, form controls
- `shared/charts.jsx` — the SVG charts (donut, bar, line, sparkline), drawn in
  the brand palette so no charting library is needed
- `shared/Overlay.jsx` — modals and drawers
- `shared/Toast.jsx` — the toast provider
- `shared/useStore.js` — `usePersistentState` (local storage, namespaced under
  `cc-demo:`) and `useLiveFeed` (the simulated activity stream)

They deliberately sit outside the site layout in `src/App.jsx`, so each one
opens as an application rather than as a page of the marketing site.

**Everything in the demos is sample data.** The API explorer talks to
`sandbox.js`, a simulated backend that runs in the browser and never touches a
network. The CRM and HRM demos keep their state in local storage only. Nothing
a visitor does in a demo can reach a live system, and no client record is
exposed.

The API explorer can point at a real API, but only if `VITE_DEMO_API_BASE` is
set to a URL that is safe to call from a public browser. It is unset by
default, and the site's own `/api/contact` function is never a valid target
for it.

---

## 11. Accessibility and performance

- Skip-to-content link, visible focus states, `aria-expanded` / `aria-controls` on all
  disclosures, `role="alert"` on form errors, and an `sr-only` label on the search input
- All animation respects `prefers-reduced-motion`, both in CSS and via Motion's
  `useReducedMotion`
- Route-level code splitting, `loading="lazy"` on below-the-fold images, explicit
  `width`/`height` on images to avoid layout shift
- Target: Lighthouse 90+ on performance, accessibility and best practices

### Responsive breakpoints checked

320px · 375px · 425px · 768px · 1024px · 1440px · 1920px
