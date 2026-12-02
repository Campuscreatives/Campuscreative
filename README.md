# CampusCreatives — Website

Multi-page marketing website for **CampusCreatives**, a digital services and website
development studio. Built with React, Vite, Tailwind CSS v4, React Router and Motion.

- **Domain:** https://campuscreatives.in
- **Stack:** React 19 · Vite 6 · Tailwind CSS 4 · React Router 7 · Lucide React · Motion 12 · EmailJS
- **Deploy target:** Vercel

---

## 1. Getting started

```bash
npm install          # install dependencies
npm run dev          # start the dev server at http://localhost:5173
```

`npm run dev` will fail with `'vite' is not recognized` if dependencies have not been
installed yet — run `npm install` first.

### Other commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Generates `sitemap.xml`, then produces the production build in `dist/` |
| `npm run preview` | Serves the production build locally to verify it |
| `npm run sitemap` | Regenerates `public/sitemap.xml` from the content data files |
| `npm run og` | Renders `public/og-cover.png` and `public/apple-touch-icon.png` |

---

## 2. Environment variables

Copy `.env.example` to `.env` and fill in what you have. **Anything left blank simply
disables that feature** — the site never fakes a result it did not produce.

```bash
cp .env.example .env
```

| Variable | Purpose | Required? |
|---|---|---|
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 (format `G-XXXXXXXXXX`) | No — analytics stays off without it |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service that sends the contact form | Only for the contact form |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template used for enquiries | Only for the contact form |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key | Only for the contact form |

> Every `VITE_` variable is bundled into the browser code. Never put a private API secret
> in `.env`. EmailJS public keys are designed to be public.

### EmailJS setup

1. Create an account at <https://www.emailjs.com> and add an **Email Service** (Gmail, SMTP…).
2. Create a **Template** with these variables — the form sends exactly these names:

   | Variable | Example |
   |---|---|
   | `from_name` | Priya Sharma |
   | `reply_to` | priya@example.com |
   | `email` | priya@example.com |
   | `phone` | +91 98765 43210 |
   | `business_name` | Acme Studio |
   | `service` | Business Website Development |
   | `budget` | ₹25,000 – ₹75,000 |
   | `preferred_contact` | email |
   | `message` | The project description |
   | `source` | CampusCreatives website — contact form |

3. Copy the **Public Key** from Account → API Keys into `.env`.
4. Set the template's "To Email" to `hello@campuscreatives.in`.

Until these are set, the contact form shows a clear "not connected yet" panel with
WhatsApp and email fallbacks — it never displays a false success message.

---

## 3. Content you need to add

All copy lives in `src/data/`. You can edit it without touching any component code.

| File | What to change |
|---|---|
| `src/data/services.js` | The nine services — copy, features, FAQs, timeline |
| `src/data/portfolio.js` | **Add your real completed projects** (see below) |
| `src/data/blog.js` | The five articles — **these need editorial review before launch** |
| `src/data/testimonials.js` | **Add real customer reviews** — the homepage switches to a testimonial carousel automatically |
| `src/config/site.js` | Brand name, contact details, social links, nav, CTA labels |
| `src/data/whyUs.js` | The six "Why choose us" strengths |
| `src/data/commitments.js` | The "Our commitment" section (stands in for testimonials) |

### Adding a real project

Append to the `projects` array in `src/data/portfolio.js`:

```js
{
  slug: 'your-project-slug',
  title: 'Project Name',
  description: 'One or two sentences on what it is and what it does.',
  category: 'Business Website',        // must match a category in PORTFOLIO_CATEGORIES
  tech: ['React', 'Node.js', 'MongoDB'],
  image: '/projects/your-project-slug.jpg',   // 1200x800 recommended
  url: 'https://example.com',                  // live site
  year: '2026',
  role: 'Design & Development',
  highlights: ['What it does', 'What it solved'],
  isDemo: false,
}
```

Real projects appear in the portfolio grid and filters automatically. Demo concepts live
in the separate `demoProjects` array and are always badged "Demo concept" — they can
never be mistaken for client work.

### Blog articles need review

The five articles in `src/data/blog.js` were drafted with AI assistance and are marked
`reviewed: false`. **Please read and correct each one before launch**, then flip the flag
to `reviewed: true`.

### Legal pages

`src/pages/PrivacyPolicy.jsx` and `src/pages/TermsAndConditions.jsx` contain bracketed
placeholders — `[Your legal business name]`, `[Jurisdiction]`, `[30]`, and so on. Replace
them and have a qualified adviser review both documents before relying on them.

---

## 4. Social preview image

Facebook, WhatsApp, LinkedIn and X do not render SVG preview images, so a PNG must be
generated. After `npm install`:

```bash
npm run og
```

This writes `public/og-cover.png` (1200×630), `public/apple-touch-icon.png` (180×180) and
`public/og-cover.svg`. Edit `scripts/og-template.svg` to change the design, then re-run.

---

## 5. SEO

Implemented in `src/config/seo.js` and `src/hooks/useSeo.js`:

- Unique title and meta description per page
- Canonical URLs, Open Graph and Twitter card tags
- `Organization` + `WebSite` schema sitewide, `Service` + `FAQPage` on service pages,
  `Article` on blog posts, `BreadcrumbList` in the navigation trail
- `public/sitemap.xml` (regenerated on every build) and `public/robots.txt`
- Semantic HTML, a single `h1` per page, and a logical heading order
- Descriptive `alt` text on every image

---

## 6. Deployment to Vercel

`vercel.json` is already configured with the SPA rewrite so direct navigation and page
refreshes work on any route.

### Via the Vercel dashboard

1. Push this project to a Git repository (GitHub, GitLab or Bitbucket).
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically. Keep:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Add the environment variables from section 2 under **Settings → Environment Variables**
   for both Production and Preview.
5. Click **Deploy**.

### Via the Vercel CLI

```bash
npm i -g vercel
vercel
vercel --prod
```

### Connecting the domain

1. In Vercel: **Settings → Domains → Add**, then enter `campuscreatives.in`.
2. Vercel shows the required DNS records. At your domain registrar, add:
   - `A` record → `76.76.21.21` (or the `cname.vercel-dns.com` CNAME Vercel gives you)
   - `www` → `cname.vercel-dns.com`
3. Add `www.campuscreatives.in` as a second domain and set it to redirect to the
   apex domain (or the other way around — pick one and redirect the other).
4. SSL is issued automatically by Vercel once DNS propagates, usually within minutes.

### Other hosts

Any static host works. Build with `npm run build` and serve the `dist/` folder, with a
fallback to `index.html` for all routes so client-side routing works on refresh.

---

## 7. Project structure

```
campuscreatives/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml          ← generated
├── scripts/
│   ├── generate-sitemap.mjs
│   ├── generate-og.mjs
│   └── og-template.svg
├── src/
│   ├── components/
│   │   ├── forms/           ContactForm
│   │   ├── layout/          Navbar, Footer, Layout, PageHero, PageTransition, ScrollToTop, Analytics
│   │   ├── sections/        Homepage sections
│   │   ├── shared/          ServiceCard, ProjectCard, BlogCard, FaqAccordion, Breadcrumbs, icons
│   │   └── ui/              Button, Card, Container, Section, SectionHeading, Badge, Reveal, Field
│   ├── config/              site.js (brand + nav), env.js (env access), seo.js (schema builders)
│   ├── data/                services, portfolio, blog, testimonials, process, whyUs, commitments, faq
│   ├── hooks/               useSeo
│   ├── lib/                 cn.js, links.js
│   ├── pages/               13 routes
│   ├── App.jsx              routes + code splitting
│   └── main.jsx             entry point
└── vercel.json
```

### Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/services` | Services overview |
| `/services/:slug` | Individual service (9 pages) |
| `/portfolio` | Portfolio with category filters |
| `/portfolio/:slug` | Project detail |
| `/about` | About |
| `/pricing` | Pricing & quotation |
| `/blog` | Blog listing with search and categories |
| `/blog/:slug` | Article |
| `/contact` | Contact with the enquiry form |
| `/privacy-policy` | Privacy policy |
| `/terms-and-conditions` | Terms and conditions |
| `/*` | Custom 404 |

---

## 8. Accessibility and performance

- Skip-to-content link, visible focus states, `aria-expanded` / `aria-controls` on all
  disclosures, `role="alert"` on form errors, and a `sr-only` label on the search input
- All animation respects `prefers-reduced-motion`, both in CSS and via Motion's
  `useReducedMotion`
- Route-level code splitting, `loading="lazy"` on below-the-fold images, explicit
  `width`/`height` on images to avoid layout shift
- Target: Lighthouse 90+ on performance, accessibility and best practices

### Responsive breakpoints checked

320px · 375px · 425px · 768px · 1024px · 1440px · 1920px
#   C a m p u s c r e a t i v e  
 