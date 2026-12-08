# CampusCreatives — Architecture, Content & SEO Strategy Plan

**Date:** 2026-12-08  
**Phase:** 2 — Architecture, Content & Strategy  
**Status:** Awaiting approval before implementation  
**Builds on:** `CAMPUSCREATIVES_SEO_EXPANSION_AUDIT.md`

---

## 0. Executive Summary

This document proposes the complete implementation plan for repositioning CampusCreatives as a two-person collaborative digital studio offering website development, SEO, and content strategy. It covers site architecture changes, page content plans, keyword mapping, SEO strategy, schema plan, cross-website linking, and implementation order.

**Nothing changes until this document is approved.** The plan is ordered so the highest-impact, lowest-risk changes come first.

---

## 1. Brand & Positioning Changes

### 1.1 New Positioning Statement

**Current (site.js):**
- Tagline: "From Coimbatore to the World."
- Headline: "Need a Website or Software for Your Business?"
- Subheadline: "We build websites, applications and business software that move your business forward."
- Description: "CampusCreatives builds websites and custom software for businesses, startups and individuals. Based in Coimbatore, Tamil Nadu, working with clients across India and worldwide."

**Proposed:**
- Tagline: "Web Development Meets Search Strategy."
- Headline: "Build a Website That Gets Found."
- Subheadline: "We design and develop websites, then make sure the right people can find them. Website development, SEO, and content strategy — handled together."
- Description: "CampusCreatives is a collaborative digital studio in Coimbatore offering website development, SEO, and content strategy. Hemalekha and Preethi bring complementary technical and search expertise to help businesses build, improve, and grow their digital presence."

**Files affected:** `src/config/site.js` — `SITE.tagline`, `SITE.headline`, `SITE.subheadline`, `SITE.description`

**Rationale:** The new positioning captures both professions without over-claiming. It targets buyers searching for "website development and SEO" together — a real search intent that neither individual can own alone.

### 1.2 OG Image Alt Text Update

**Proposed:** `CampusCreatives, website development and SEO services in Coimbatore and worldwide`  
*(Replaces "website and custom software development" to reflect expanded positioning.)*

---

## 2. Team Section

### 2.1 Placement Decision

**Recommendation:** Add a new "Team" section to the existing `/about` page. This keeps the About page as the single authority on who CampusCreatives is, avoids creating a thin standalone `/team` page, and matches how small studios typically present themselves.

A second option — `/team` as a standalone route — is feasible but adds a low-priority URL. It is listed here as an alternative if the About page becomes too long.

### 2.2 Section Headline and Copy

**Section title:** Meet the Minds Behind CampusCreatives  
**Supporting copy:** Two complementary skill sets. One shared vision. We bring website development, search optimisation, and content strategy together to create digital experiences that work and get discovered.

### 2.3 Profile Card — Hemalekha

**Role:** Web Developer & Digital Solutions Specialist  
**Intro (proposed):** Hemalekha is the web developer and founder of CampusCreatives. She builds websites, e-commerce stores, custom web applications and business software using the MERN Stack, working with clients across India and internationally.  
**Expertise tags:** React.js, TypeScript, Node.js, Express.js, MongoDB, MERN Stack, Website Development, E-commerce, Custom Web Applications, CRM & HRM Development, AI Integration  
**CTA:** View our work → `/portfolio`  
**Photo:** Use existing profile image if available; otherwise use a professional placeholder (not generated)  
**Person schema:** Yes — if the profile section is added

### 2.4 Profile Card — Preethi

**Role:** SEO Specialist & Content Strategist  
**Intro (proposed):** Preethi is an on-page SEO specialist and content writer. She helps businesses improve their search visibility through keyword research, on-page optimisation, content strategy, and optimisation for AI search tools including AEO and GEO.  
**Expertise tags:** On-Page SEO, Keyword Research, SEO Content Writing, Content Optimisation, AEO, GEO, SEO Audits, Screaming Frog, Ahrefs, Google Search Console  
**CTA:** View Preethi's portfolio → `https://preethy.campuscreatives.in/` (opens in new tab, `rel="noopener"`)  
**Photo:** Do not use until Preethi provides written consent; use an initials/monogram placeholder  
**Person schema:** Add after written consent is confirmed

**Important constraints:**
- Do not use Preethi's personal email (preethyy59@gmail.com) on CampusCreatives contact channels
- Do not list her current employer (EethalNad IT Solutions)
- Do not reproduce her résumé content verbatim
- Do not attribute EethalNad client results to CampusCreatives

### 2.5 Files Affected

| File | Change |
|---|---|
| `src/pages/About.jsx` | Add team section with two profile cards |
| `src/config/seo.js` | Add `personSchema()` builder (Hemalekha + Preethi, separately) |
| `src/data/team.js` | **New file** — team member data (name, role, intro, expertise, links) |
| `src/components/shared/TeamCard.jsx` | **New component** — profile card |

---

## 3. Site Architecture Proposal

### 3.1 New Routes

| Route | Page | Priority |
|---|---|---|
| `/services/seo-services` | SEO Services landing page | High |
| (optional) `/team` | Team standalone page | Low |

**No new routes are needed** for the team section if placed on `/about`.

### 3.2 Modified Routes

| Route | Current | Proposed change |
|---|---|---|
| `/` | "Need a Website or Software?" | New headline, subheadline, description, add SEO CTA |
| `/about` | Hemalekha-only studio profile | Add team section |
| `/services` | 10-service flat grid | Reorganise into 4 category groups |
| `/contact` | General enquiry form | Add service-category dropdown |

### 3.3 Routes That Stay Unchanged

All 10 existing service detail pages, all portfolio project pages, all blog posts, all demo routes, pricing, legal pages.

### 3.4 Navigation Changes

**Current `NAV_LINKS`:** Home, Services (dropdown), Portfolio, About, Blog, Contact

**Proposed — no change to top-level links.** The Services dropdown can optionally group items by category once the services listing page is updated. This is a cosmetic change — no routing change is needed.

**Proposed Services dropdown grouping:**
```
Website Development
  → Website Development
  → E-commerce Development
  → UI/UX Design
  → MERN Stack Development
  → Custom Software Development

SEO & Search
  → SEO Services  ← NEW

Business Software
  → CRM Development
  → HRM Development
  → AI Integration & Automation

Brand & Digital
  → Digital Branding
  → Digital Solutions
```

**File affected:** `src/config/site.js` — `NAV_LINKS` (add grouping metadata) or `src/components/layout/Navbar.jsx` (if grouping is rendered dynamically)

---

## 4. Service Reorganisation Plan

### 4.1 Services Listing Page

The current `/services` page shows a flat grid of all 10 services using `serviceCategories` from `services.js`. The proposal adds a 4-category grouping in the listing view only. The underlying service detail pages are not affected.

**Proposed category groups for the listing page:**

**A — Website Development & Design**
Maps to: `website-development`, `ecommerce-development`, `ui-ux-design`, `mern-stack-development`, `custom-software-development`, `digital-branding`  
Team attribution: Hemalekha

**B — SEO & Search Visibility** ← NEW CATEGORY
Maps to: `seo-services` (new)  
Services shown: On-Page SEO, Technical SEO, Keyword Research, Content SEO, Local SEO, AEO, GEO  
Team attribution: Preethi

**C — Digital Solutions**
Maps to: `crm-development`, `hrm-development`, `ai-integration-automation`, `digital-solutions`  
Team attribution: Hemalekha

**D — Content Strategy** ← integrated into SEO page, not a separate service page
Rationale: "Website content writing", "service page content" and "blog content" are sub-services of the SEO offering. Creating separate thin service detail pages for each would produce low-quality, near-duplicate content. These are listed as deliverables within the SEO services page.

### 4.2 New SEO Service Entry in services.js

A new entry with `slug: 'seo-services'` is added to `SERVICE_LIST`. All existing service entries are retained unchanged.

**Key fields:**
```js
{
  slug: 'seo-services',
  title: 'SEO Services',
  shortTitle: 'SEO',
  icon: 'SearchCheck',          // Lucide icon
  category: 'SEO & Search Visibility',
  featured: true,
  tagline: 'Get found by the right people, in search and in AI.',
  metaDescription: 'Professional SEO services in Coimbatore...',
  ...
}
```

This entry is used to:
- Generate the Service schema on the SEO page
- Include the page in sitemaps
- Show the service in the services listing grid

The dedicated `SeoServices.jsx` page component handles the richer layout (process visuals, tools grid, specialist profile reference, audit CTA).

---

## 5. Homepage Content Plan

### 5.1 Hero Section

| Element | Current | Proposed |
|---|---|---|
| Headline | "Need a Website or Software for Your Business?" | "Build a Website That Gets Found." |
| Subheadline | "We build websites, applications and business software that move your business forward." | "We design and develop websites, then make sure the right people can find them. Website development, SEO, and content strategy — handled together." |
| CTA 1 | "Tell Us About Your Project" | Keep as-is |
| CTA 2 | "Explore Our Services" | Keep as-is |
| CTA 3 (new) | — | "Meet Our Team" → `/about#team` |

### 5.2 Services Grid

Add "SEO Services" card to the services grid. Attribution tag: "Preethi — SEO Specialist".

### 5.3 Why Choose Us Section

Add an entry for "SEO & Search Expertise" to reflect the expanded offering:

> "We bring search strategy into every project. From keyword-informed content to technical SEO and AI search optimisation, we help your digital presence grow beyond the launch day."

### 5.4 Metadata

- **Title:** `Website Development & SEO Services in Coimbatore | CampusCreatives`
- **Description:** `CampusCreatives offers website development and SEO services in Coimbatore. We build fast, responsive websites and help businesses get found through strategic SEO, content optimisation and AI search strategy.`
- **Canonical:** `/`
- **Schema:** Organization, ProfessionalService, WebSite (all existing — no change needed)

**Files affected:** `src/pages/Home.jsx`, `src/config/site.js`, `src/data/whyUs.js`

---

## 6. About Page Updates

### 6.1 Current State

The About page describes CampusCreatives as "a focused web development studio founded by a developer with one year of hands-on MERN Stack experience". This needs updating to reflect the collaboration and the expanded service offering.

### 6.2 Proposed Introductory Text

**Current meta description:** "CampusCreatives is a focused web development studio founded by a developer with one year of hands-on MERN Stack experience. We build modern, business-focused websites with direct communication."

**Proposed:** "CampusCreatives is a collaborative digital studio in Coimbatore. We offer website development, SEO, and content strategy — built on direct communication and practical digital expertise."

### 6.3 Existing Principles Section

The five principles (Start with the business, Clarity over decoration, Built to be maintained, Say the honest thing, Ownership from day one) are well-written and should stay unchanged.

### 6.4 New Team Section (after Principles)

Insert before the existing services grid at the bottom of the About page. The team section is an `id="team"` anchor for deep-linking from the homepage CTA.

### 6.5 Metadata

- **Title:** `About CampusCreatives | Web Development & SEO Studio in Coimbatore`
- **Description:** `CampusCreatives is a collaborative digital studio in Coimbatore offering website development, SEO, and content strategy. Meet Hemalekha and Preethi.`
- **Canonical:** `/about`
- **Person schemas:** Hemalekha (ready to implement); Preethi (pending written consent)

**Files affected:** `src/pages/About.jsx`

---

## 7. SEO Services Page Plan (`/services/seo-services`)

### 7.1 Metadata

- **Title:** `SEO Services in Coimbatore | On-Page, Technical & Local SEO | CampusCreatives`
- **Description:** `Grow your online visibility with professional SEO services in Coimbatore. On-page SEO, technical SEO, keyword research, local SEO, content optimisation, AEO and GEO.`
- **Canonical:** `/services/seo-services`

### 7.2 Heading Hierarchy

```
H1: Professional SEO Services That Help Your Business Get Found Online
  H2: What We Cover
    H3: On-Page SEO
    H3: Technical SEO
    H3: Keyword Research
    H3: Content SEO
    H3: Local SEO
    H3: AEO — Answer Engine Optimisation
    H3: GEO — Generative Engine Optimisation
  H2: Our SEO Process
    H3: 1. Audit & Baseline
    H3: 2. Research & Strategy
    H3: 3. On-Page Optimisation
    H3: 4. Content & Authority
    H3: 5. Measure & Improve
  H2: Tools We Use
  H2: Request a Free SEO Audit
  H2: Frequently Asked Questions
```

### 7.3 On-Page Copy

**H1 supporting paragraph:**
> We help businesses improve their search visibility through strategic SEO, technical optimisation, quality content and local search strategy. From improving existing websites to building search-friendly websites from scratch, CampusCreatives helps businesses create a stronger online presence.

**SEO Disclaimer (in FAQs and process section):**
> No ethical SEO provider can guarantee specific rankings. Search engines decide where pages appear. We guarantee that the work is done properly, transparently, and that you receive honest reporting.

### 7.4 Content SEO Section (Content Strategy services)

Rather than creating separate service pages for content writing, service page content, and blog content, these appear as a sub-service within the SEO page:

> **Content SEO** — We write and optimise website content, service pages, landing pages, and blog posts built around what your customers are actually searching for. Content that answers real questions ranks better and converts better.

This is enough to target "SEO content writing services" without a thin duplicate page.

### 7.5 SEO Specialist Reference

A concise reference to Preethi within the page (Option A from the audit — no name visible until consent confirmed):

> Our SEO work is delivered by a dedicated on-page SEO and content specialist based in Coimbatore, with hands-on experience in keyword research, on-page optimisation, AEO, GEO, and content strategy across e-commerce, healthcare, automation, and professional services sectors.

**Once written consent is confirmed:** Update to "Preethi, our on-page SEO and content specialist" with a link to `https://preethy.campuscreatives.in/`.

### 7.6 FAQs (7 items)

1. How long does SEO take to show results?
2. Do you guarantee Google rankings?
3. What is the difference between on-page SEO and technical SEO?
4. What is AEO and how is it different from SEO?
5. What is GEO and how does AI search work?
6. Do you offer SEO for existing websites?
7. How much does SEO cost?

### 7.7 Schema

| Schema | Implementation |
|---|---|
| Service | `seo-services` entry from `services.js` |
| FAQPage | 7 FAQ items above |
| BreadcrumbList | Home > Services > SEO Services |

**File:** `src/pages/SeoServices.jsx` (new), `src/config/seo.js` (no change needed)

---

## 8. Contact Page Updates

### 8.1 Current State

The contact form in `ContactForm.jsx` collects: name, email, phone (optional), and message.

### 8.2 Proposed Addition

Add a **Service Interest** dropdown field:

```
Options:
- Website Development
- E-commerce Development
- SEO Services
- Website + SEO Package
- CRM / HRM Development
- AI Integration
- Digital Branding
- Other / Not sure
```

This field is optional. When the contact form is linked from a specific service page, the relevant option is pre-selected via a URL parameter or query string (e.g., `?service=seo-services`).

**Additional CTA block on SEO page:** A WhatsApp deep-link with pre-filled message: `"Hi, I'd like to request a free SEO audit for [website URL]"` — built using the existing `whatsappLink()` from `src/lib/links.js`.

**Files affected:** `src/components/forms/ContactForm.jsx`, `src/pages/Contact.jsx`

---

## 9. Keyword Mapping

### 9.1 Primary Keywords → Pages

| Keyword | Search intent | Mapped page | Priority |
|---|---|---|---|
| Website development company Coimbatore | Commercial | `/` + `/services/website-development` | High |
| Web developer in Coimbatore | Commercial | `/about` (team section) | High |
| Freelance web developer Coimbatore | Commercial | `/services/website-development` | High |
| SEO services in Coimbatore | Commercial | `/services/seo-services` | High |
| SEO specialist Coimbatore | Commercial | `/services/seo-services` + `/about#team` | High |
| Website design and development | Commercial | `/` + `/services/website-development` | High |
| Website development and SEO services | Commercial | `/` | High |

### 9.2 Secondary Keywords → Pages

| Keyword | Search intent | Mapped page |
|---|---|---|
| MERN Stack developer Coimbatore | Commercial | `/services/mern-stack-development` + `/about#team` |
| React JS developer Coimbatore | Commercial | `/services/mern-stack-development` + `/about#team` |
| Business website development | Commercial | `/services/website-development` |
| E-commerce website development | Commercial | `/services/ecommerce-development` |
| Portfolio website development | Commercial | `/services/website-development` |
| On-page SEO services | Commercial | `/services/seo-services` |
| SEO content writing | Commercial | `/services/seo-services` |
| AEO services | Informational / Commercial | `/services/seo-services` |
| GEO services | Informational / Commercial | `/services/seo-services` |
| Technical SEO services | Commercial | `/services/seo-services` |
| Local SEO Coimbatore | Commercial / Local | `/services/seo-services` |
| SEO agency Coimbatore | Commercial | `/services/seo-services` |
| Freelance SEO Coimbatore | Commercial | `/services/seo-services` |

### 9.3 Blog Target Keywords → Posts

| Blog post title | Primary keyword | Secondary |
|---|---|---|
| How Much Does SEO Cost in Coimbatore? | SEO cost Coimbatore | freelance SEO pricing |
| On-Page SEO vs Technical SEO | on-page SEO vs technical SEO | difference between SEO types |
| Why Your Website Is Not Appearing on Google | website not on Google | website not ranking |
| How to Improve Your Google Search Rankings | improve Google search rankings | SEO tips |
| Local SEO for Small Businesses in Coimbatore | local SEO Coimbatore | Google Maps SEO |
| What Is AEO and How Is It Different from SEO? | what is AEO | answer engine optimisation |
| What Is GEO and How Does AI Search Work? | what is GEO | generative engine optimisation AI search |
| Why Every Business Needs an SEO-Friendly Website | SEO friendly website | website SEO importance |
| Website SEO Audit Checklist | SEO audit checklist | website audit steps |
| Common Technical SEO Problems and How to Fix Them | technical SEO problems | technical SEO fixes |

**All 10 posts link to `/services/seo-services` as the primary conversion target.**

---

## 10. Schema Implementation Plan

### 10.1 Site-wide Schema (unchanged)

| Schema | Location | Status |
|---|---|---|
| Organization | Layout — every page | Present, retain |
| ProfessionalService | Layout — every page | Present, retain |
| WebSite | Layout — every page | Present, retain |

### 10.2 Per-page Schema (new and updated)

| Page | Schemas |
|---|---|
| `/services/seo-services` | Service, FAQPage, BreadcrumbList |
| `/about` (with team) | BreadcrumbList, Person × 2 (Hemalekha now; Preethi pending consent) |
| `/` (homepage) | Existing Organization/ProfessionalService — update description string only |
| Blog posts (new) | Article, BreadcrumbList (already implemented pattern) |

### 10.3 Person Schema — Hemalekha

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://campuscreatives.in/#hemalekha",
  "name": "Hemalekha",
  "jobTitle": "Web Developer & Digital Solutions Specialist",
  "worksFor": { "@id": "https://campuscreatives.in/#organization" },
  "url": "https://campuscreatives.in/about",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Coimbatore",
    "addressRegion": "Tamil Nadu",
    "addressCountry": "IN"
  },
  "knowsAbout": [
    "MERN Stack Development", "React.js", "Node.js", "Express.js",
    "MongoDB", "TypeScript", "Website Development", "E-commerce Development"
  ]
}
```

### 10.4 Person Schema — Preethi (pending consent)

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://preethy.campuscreatives.in/#preethi",
  "name": "Preethi",
  "jobTitle": "SEO Specialist & Content Strategist",
  "url": "https://preethy.campuscreatives.in/",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Coimbatore",
    "addressRegion": "Tamil Nadu",
    "addressCountry": "IN"
  },
  "knowsAbout": [
    "On-Page SEO", "Keyword Research", "SEO Content Writing",
    "AEO", "GEO", "Content Optimisation", "Technical SEO"
  ]
}
```

The `@id` above points to her own domain, which is appropriate for a collaborator with an independent portfolio. This schema is added to `/about` only after written consent.

---

## 11. Cross-Website SEO Strategy

### 11.1 CampusCreatives → Preethi links

| Source page | Link text | Target |
|---|---|---|
| `/about` team card | "View Preethi's portfolio" | `https://preethy.campuscreatives.in/` |
| `/services/seo-services` specialist section | "Preethi's professional portfolio" (once approved) | `https://preethy.campuscreatives.in/` |
| Blog posts on SEO topics | "Preethi's work" or "our SEO specialist" (once approved) | `https://preethy.campuscreatives.in/` |

**Attribute:** `rel="noopener"` — do not use `rel="nofollow"`. These are genuine editorial links between related professional profiles.

### 11.2 Preethi Portfolio → CampusCreatives links

**Recommended additions to preethy.campuscreatives.in** (request to Preethi, not our implementation):
- Footer or header: "Collaborating with CampusCreatives" → `https://campuscreatives.in/`
- Contact section: "Available for freelance projects through CampusCreatives" with link
- About section: mention collaboration

**This requires Preethi's own decision and edit to her site.** CampusCreatives cannot modify `preethy.campuscreatives.in`.

### 11.3 Anchor text guidance

| Anchor text | Use for |
|---|---|
| "CampusCreatives" | Direct brand reference |
| "our SEO specialist" | Service context reference |
| "Preethi's portfolio" | Direct personal reference |
| "web development services" | Service link on her site |

Avoid repeating exact-match keyword anchors ("SEO services Coimbatore") in every link.

### 11.4 Content Separation — No Duplication

| Website | Purpose |
|---|---|
| campuscreatives.in | Service offering, collaboration, portfolio, business enquiries |
| preethy.campuscreatives.in | Individual expertise, personal experience, professional portfolio |

The SEO page on CampusCreatives covers the service. Preethi's portfolio covers her expertise. They serve different search intents and audiences. No page on CampusCreatives reproduces her full biography, tool list, or experience section verbatim.

---

## 12. Technical SEO Improvements

### 12.1 Sitemap

**Add on approval:**
```xml
<url>
  <loc>https://campuscreatives.in/services/seo-services</loc>
  <lastmod>2026-12-08</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.9</priority>
</url>
```

Add each new blog post URL as it is published. Priority: 0.7.

### 12.2 Robots.txt

No changes required. The current `robots.txt` is correct.

### 12.3 Internal Linking Improvements

| Source | Add link to | Anchor text |
|---|---|---|
| `/services/digital-solutions` | `/services/seo-services` | "dedicated SEO programme" |
| `/blog/local-seo-for-indian-small-businesses` | `/services/seo-services` | "our local SEO services" |
| `/` homepage services grid | `/services/seo-services` | Card title "SEO Services" |
| `/about` team section | `/services/seo-services` | "SEO services" |
| Each new SEO blog post | `/services/seo-services` | Varies per post |

### 12.4 Image Alt Text

No new images are introduced in Phase 1 (team section uses CSS or SVG placeholders if photos are not available). Once profile photos are authorised and added, alt text must be:

- Hemalekha: `"Hemalekha, web developer and founder of CampusCreatives, Coimbatore"`
- Preethi: `"Preethi, SEO specialist and content strategist at CampusCreatives"`

### 12.5 Core Web Vitals

The site is a React SPA with code-splitting and lazy loading already in place. No structural performance changes are proposed. New pages (SeoServices.jsx) should follow the same lazy-import pattern already used in `App.jsx`.

### 12.6 Mobile SEO

All new components follow the existing mobile-first design pattern (Tailwind, responsive breakpoints). No structural changes needed.

---

## 13. Portfolio & Case Studies Plan

### 13.1 Current Portfolio (from sitemap and audit)

| Slug | Type |
|---|---|
| `subwikhas-hub` | Real client project |
| `demo-verdant-grocery` | Demo |
| `demo-northbound-coffee` | Demo |
| `demo-ember-and-ash` | Demo |
| `demo-atlas-freight` | Demo |

### 13.2 SEO Case Studies

No approved SEO case studies exist for CampusCreatives-delivered work. No case studies are invented or published without real, verified data and client permission.

**Short-term:** The `/portfolio` page adds a note or empty-state card: "SEO case studies coming soon — we document real results with verified data once projects complete."

**Data structure for future SEO case studies** (to be added to `src/data/portfolio.js` or a new `src/data/seoCaseStudies.js`):

```js
{
  slug: '',
  projectName: '',
  industry: '',
  websiteUrl: '',           // only if authorised
  services: [],             // e.g. ['On-Page SEO', 'Content SEO']
  deliveredBy: 'Preethi',   // or 'Hemalekha' or 'Both'
  challenges: [],
  targetKeywords: [],
  strategy: '',
  technicalImprovements: [],
  contentImprovements: [],
  tools: [],
  results: '',              // only verified, specific figures
  evidence: '',             // GSC screenshot path, before/after
  clientApproved: false,    // must be true before publishing
}
```

### 13.3 Portfolio Attribution

When future projects are added, include a "Delivered by" or "Services" field that accurately reflects which team member led each service:
- Web development projects: Hemalekha
- SEO/content projects: Preethi
- Combined: Both (only if genuinely collaborative)

---

## 14. Implementation Order

Ordered from highest impact to lowest risk. Phases 3–5 of the brief begin after approval.

| Priority | Task | Files | Approval needed |
|---|---|---|---|
| 1 | Add `seo-services` entry to `services.js` | `src/data/services.js` | None |
| 2 | Create `SeoServices.jsx` page | `src/pages/SeoServices.jsx` | None |
| 3 | Register route in `App.jsx` | `src/App.jsx` | None |
| 4 | Add SEO page to sitemap | `public/sitemap.xml` | None |
| 5 | Update homepage headline and description | `src/config/site.js`, `src/pages/Home.jsx` | Your sign-off |
| 6 | Add team section to About page | `src/pages/About.jsx`, `src/data/team.js`, `src/components/shared/TeamCard.jsx` | Your sign-off + Preethi consent for name |
| 7 | Add Person schema for Hemalekha | `src/config/seo.js` | None (your own profile) |
| 8 | Add Person schema for Preethi | `src/config/seo.js`, `src/pages/About.jsx` | Preethi written consent |
| 9 | Update About page meta + description | `src/pages/About.jsx` | None |
| 10 | Update services listing page grouping | `src/pages/Services.jsx` | None |
| 11 | Add service-interest field to contact form | `src/components/forms/ContactForm.jsx` | None |
| 12 | Add internal link on `digital-solutions` page | `src/data/services.js` (FAQ or overview) | None |
| 13 | Update local SEO blog post with internal link | `src/data/blog.js` | None |
| 14 | Add first batch of SEO blog posts (2–3) | `src/data/blog.js` | Content to be drafted |
| 15 | Add `whyUs.js` SEO entry | `src/data/whyUs.js` | None |

---

## 15. Decisions Required Before Implementation

| Decision | Who decides | Impact |
|---|---|---|
| Approve this plan | Hemalekha | Unlocks all implementation |
| Preethi's name on team section | Preethi | Unlocks named profile |
| Preethi's photo on team section | Preethi | Unlocks photo in TeamCard |
| Person schema for Preethi | Preethi | Unlocks schema |
| Link from preethy.campuscreatives.in back to campuscreatives.in | Preethi (her site) | Unlocks cross-link benefit |
| Homepage headline change | Hemalekha | Affects hero section |
| Blog post drafting: who writes each post | Both | Unlocks content calendar |

---

## 16. What Does Not Change

- All 10 existing service pages and their content
- All portfolio projects (Subwikhas Hub and four demos)
- All 5 existing blog posts
- Contact email `info@campuscreatives.in` and WhatsApp number
- Brand identity, Tailwind tokens, component library
- Legal pages
- Demo routes (`/demo/api`, `/demo/crm`, `/demo/hrm`)
- Existing schema implementation (Organization, ProfessionalService, WebSite, all Service schemas)
- Pricing page
- `src/config/site.js` — founder name, email, whatsapp, location, instagram

---

## 17. Post-Implementation Testing Checklist

After each phase:

| Check | Method |
|---|---|
| `npm run build` completes without errors | Terminal |
| All existing routes load | Manual browser test |
| New `/services/seo-services` loads | Manual browser test |
| Canonical tag correct on SEO page | DevTools > Elements |
| Title and meta description correct | DevTools |
| Service schema valid | Google Rich Results Test |
| FAQPage schema valid | Google Rich Results Test |
| BreadcrumbList schema valid | Google Rich Results Test |
| Person schema valid (once added) | Google Rich Results Test |
| sitemap.xml updated | Direct URL access |
| robots.txt unchanged | Direct URL access |
| Mobile responsive — SEO page | Chrome DevTools |
| Mobile responsive — About team section | Chrome DevTools |
| Enquiry form sends, service-interest field included | End-to-end test |
| WhatsApp CTA deep link works | Mobile device |
| Cross-links Preethi portfolio open in new tab | Manual check |
| Internal links from digital-solutions and blog post | Manual check |
| No console errors | Chrome DevTools |
| Google Search Console URL inspection (post-deploy) | Search Console |

---

*Implementation begins only after this plan is reviewed and approved.*
