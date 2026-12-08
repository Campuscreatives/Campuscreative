# CampusCreatives — SEO Expansion Audit & Implementation Plan

**Date:** 2026-12-08  
**Status:** Awaiting approval before implementation  
**Prepared by:** Claude (Sonnet 4.6)

---

## Part 1 — Existing Website Investigation

### 1.1 Technology Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite (SPA) |
| Routing | React Router v6 |
| Styling | Tailwind CSS v4 |
| Backend | Node.js, Express, MongoDB |
| Deployment | Vercel (inferred from config) |
| Analytics | Google Analytics 4 (measurement ID driven) |
| SEO | Custom `useSeo` hook + `src/config/seo.js` |

The site is a client-rendered SPA. Googlebot can crawl JavaScript-rendered pages via deferred indexing, but prerendering or SSR would improve first-crawl speed for new pages. This is worth flagging but not necessarily blocking.

---

### 1.2 Existing Route Architecture

```
/                           Homepage
/services                   Services index
/services/:slug             Service detail (dynamic)
/portfolio                  Portfolio index
/portfolio/:slug            Project detail (dynamic)
/about                      About page
/pricing                    Pricing page
/blog                       Blog index
/blog/:slug                 Blog post (dynamic)
/contact                    Contact page
/privacy-policy             Privacy policy
/terms-and-conditions       Terms and conditions
/demo/api                   API demo (outside layout)
/demo/crm                   CRM demo (outside layout)
/demo/hrm                   HRM demo (outside layout)
```

**Missing from router (target new pages):**
- `/services/seo-services` — Dedicated SEO landing page
- `/team` or `/about/seo-specialist` — Specialist profile (pending approval)
- `/portfolio/seo-case-studies` — SEO case studies section (pending real data)

---

### 1.3 Existing Service Pages (10 services)

| Slug | Title | SEO overlap |
|---|---|---|
| `website-development` | Website Development | Mentions SEO metadata/sitemap in deliverables |
| `ecommerce-development` | E-commerce Development | — |
| `ui-ux-design` | UI/UX Design | — |
| `mern-stack-development` | MERN Stack Development | — |
| `crm-development` | Custom CRM Development | — |
| `hrm-development` | HRM Solutions | — |
| `custom-software-development` | Custom Software Development | — |
| `ai-integration-automation` | AI Integration and Automation | — |
| `digital-branding` | Digital Branding | — |
| `digital-solutions` | Digital Solutions | **Main existing SEO entry** — covers SEO, performance, analytics, hosting, maintenance broadly |

**Key finding:** `digital-solutions` currently acts as a catch-all for SEO plus hosting, maintenance and domain registration. It lists "SEO optimisation" as one of eight deliverable bullets. It is not targeted at anyone searching for "SEO services Coimbatore" and would not rank for those terms. A dedicated SEO service page is required.

**What must not break:** The `digital-solutions` service page must stay. It correctly covers the full digital health suite. The new SEO page sits alongside it at `/services/seo-services`, not replacing it.

---

### 1.4 Existing Blog Content

| Slug | Title | Category |
|---|---|---|
| `choose-right-website-small-business` | How to Choose the Right Website for Your Small Business | Website Development |
| `why-your-website-is-slow` | Why Your Website Is Slow | Performance |
| `local-seo-for-indian-small-businesses` | Local SEO for Indian Small Businesses | SEO |
| `mern-stack-vs-wordpress` | MERN Stack vs WordPress | Technology |
| `why-your-website-is-not-getting-enquiries` | Why Your Website Is Not Getting Enquiries | Conversion |

**Key finding:** A blog post on local SEO already exists. This is a useful foundation. It should be internally linked from the new SEO service page and updated to reference the services on offer.

Blog categories defined: `Website Development`, `Performance`, `SEO`, `Technology`, `Conversion` — all set up in `src/data/blog.js`.

---

### 1.5 Existing SEO Implementation

| Element | Status |
|---|---|
| `useSeo` hook | Custom, sets title, description, canonical, OG, Twitter |
| Organization schema | Implemented — `src/config/seo.js` |
| ProfessionalService schema | Implemented — `localBusinessSchema()` |
| WebSite schema | Implemented |
| Service schema | Implemented per detail page |
| FAQPage schema | Implemented — used on service detail pages |
| Article schema | Implemented — used on blog posts |
| BreadcrumbList schema | Implemented — utility function ready |
| Person schema | **Not implemented** |
| sitemap.xml | Present — `public/sitemap.xml`, 32 URLs, manually maintained |
| robots.txt | Present — `public/robots.txt` |
| Canonical URLs | Set per page via `useSeo` hook |
| OG / Twitter cards | Set per page via `useSeo` hook |

**Gap:** No Person schema implemented. This is needed if a specialist profile page is approved.  
**Gap:** Sitemap is manually edited. It will need updating with new SEO pages once implemented.  
**Note:** The sitemap uses `https://campuscreatives.in` (non-www) consistently. The live website title says "CampusCreatives | Website and Custom Software Development in Coimbatore". The canonical host is non-www.

---

### 1.6 Existing Data Architecture (single-source-of-truth files)

| File | Purpose |
|---|---|
| `src/config/site.js` | SITE config, NAV_LINKS, FOOTER_NAV, CTA |
| `src/config/seo.js` | Schema builders, URL helpers |
| `src/data/services.js` | Service catalogue (`SERVICE_LIST`, `serviceCategories`) |
| `src/data/blog.js` | Blog posts and categories |
| `src/data/portfolio.js` | Portfolio projects |
| `src/data/whyUs.js` | Why Choose Us points |
| `src/data/process.js` | Agency process steps |
| `src/data/tech.js` | Technology stack marks |
| `src/lib/links.js` | WhatsApp and mailto link builders |

**Key finding:** Services are data-driven. A new SEO service is added to `SERVICE_LIST` in `services.js` with the correct slug and all required fields. The router already handles `/services/:slug` dynamically. No new routing code is needed for a standard service detail page.

**However**, the SEO page specified in the brief (`/services/seo-services`) needs richer content than a standard service detail page (process visuals, tools grid, audit CTA, specialist profile tie-in). A dedicated page component is recommended rather than relying on the generic `ServiceDetail.jsx` renderer.

---

## Part 2 — Preethi Portfolio Investigation

**URL:** https://preethy.campuscreatives.in/  
**Type:** Single-page personal portfolio  

### 2.1 Specialist Profile Summary

| Field | Detail |
|---|---|
| Name | Preethi |
| Role | On-Page SEO & Content Writer |
| Location | Coimbatore, India |
| Tagline | SEO · AEO · GEO |
| Education | BE Computer Science & Engineering, Karpagam Academy of Higher Education (2022–2026) |
| Current employer | EethalNad IT Solutions, Coimbatore (Dec 2025–Present) |
| Personal email | preethyy59@gmail.com (do not use on CampusCreatives) |
| LinkedIn | linkedin.com/in/preethyy59 |

### 2.2 Declared Services (from portfolio)

1. Keyword Research & Optimisation (long-tail, People Also Ask, keyword mapping)
2. On-Page SEO (title tags, meta descriptions, headings, internal linking)
3. Content Writing (blogs, service pages, landing copy)
4. Content Optimisation (refreshing, gap filling)
5. AEO & GEO (FAQs, schema, AI Overviews)
6. Page Audits (on-page and technical health, prioritised fix lists)
7. Creative Website Ideas (page concepts, section ideas, content angles)

### 2.3 Tools Declared

**Search & Analytics:** Google Search Console, Google Analytics, Screaming Frog, Ahrefs  
**WordPress & SEO Plugins:** WordPress, Rank Math SEO, SEOPress Insights, Yoast SEO  
**AI Tools:** Claude (automations for SEO and content workflows), ChatGPT, Perplexity

### 2.4 Experience Claims (from portfolio — not independently verified)

- Dec 2025–Present: On-Page SEO & Content Writer at EethalNad IT Solutions, Coimbatore
- SEO/AEO/GEO content described as bringing client pages into Google AI Overviews and top 3 results
- Long-tail keyword plans built around People Also Ask
- Keyword research, on-page optimisation, writing and page audits across multiple client sites
- Industries mentioned: E-commerce, Healthcare, Automation, Manufacturing, Personal portfolios

**IMPORTANT — Ethics & Compliance Note:**  
The experience claims above belong to Preethi's employment at EethalNad IT Solutions, not to CampusCreatives. These must not be presented as CampusCreatives agency achievements. What CampusCreatives can legitimately say: Preethi is an SEO specialist available through CampusCreatives, with expertise in the listed skills and tools. Any case studies shown on the CampusCreatives site must be projects she completed through CampusCreatives (or with explicit written permission from EethalNad and the relevant clients).

---

## Part 3 — Gap Analysis

### 3.1 Search Visibility Gaps

| Target keyword theme | Current coverage | Gap |
|---|---|---|
| "SEO services Coimbatore" | No dedicated page | High priority — dedicate new page |
| "SEO company Coimbatore" | No page | Covered by new page |
| "SEO agency Coimbatore" | No page | Covered by new page |
| "Freelance SEO Coimbatore" | No page | Covered by new page |
| "On-page SEO services" | Mentioned in digital-solutions | Need dedicated content |
| "Technical SEO services" | Mentioned in digital-solutions | Need dedicated content |
| "Local SEO Coimbatore" | 1 blog post exists | Link from new page; consider dedicated section |
| "SEO audit" | digital-solutions deliverable only | Need audit-specific CTA section |
| "AEO services" | Not present | New page section |
| "GEO services" | Not present | New page section |
| "Content SEO / SEO content writing" | Not present | New page section |
| "Keyword research services" | Not present | New page section |
| "Website development Coimbatore" | Strong coverage — homepage + service page | Good |
| "MERN stack development Coimbatore" | Good coverage | Good |

### 3.2 Structural Gaps

- No `/services/seo-services` page
- No dedicated SEO specialist profile page (pending approval)
- No SEO case study section (no approved project data yet)
- Sitemap has 32 URLs — needs new SEO pages added
- `NAV_LINKS` and `FOOTER_NAV` in `site.js` do not reference any SEO-specific entry
- Contact form does not have an SEO-specific enquiry path or audit request form
- No WhatsApp SEO enquiry CTA separate from general contact
- `serviceCategories` in `services.js` has no SEO category — services listing page will not show SEO without it

### 3.3 Schema Gaps

| Schema type | Status | Action |
|---|---|---|
| Organization | Present | Extend `sameAs` with LinkedIn if added |
| ProfessionalService | Present | Add `hasOfferCatalog` referencing SEO services |
| Service (SEO page) | Missing | Add for new page |
| FAQPage (SEO page) | Missing | Add with SEO-specific FAQs |
| Person (Preethi) | Missing | Implement only if specialist profile page approved |
| BreadcrumbList | Built but not used on all pages | Use on new SEO page |

### 3.4 Content Gaps

- No blog posts targeting: AEO, GEO, technical SEO, keyword research, on-page SEO specifics
- Existing local SEO blog post does not link to any SEO service
- No FAQ content on the site targeting SEO cost, timelines, or what SEO delivers
- No content addressing "why your website does not rank" beyond the existing conversion-focused blog post

---

## Part 4 — Implementation Plan

> Implementation starts **after approval of this document**.

### Phase 3 — Dedicated SEO Landing Page

**New file:** `src/pages/SeoServices.jsx`  
**New route:** Add `<Route path="services/seo-services" element={<SeoServices />} />` in `App.jsx`  
**New data:** Add SEO service entry to `src/data/services.js` (for schema, footer links, sitemap)

**Page sections:**
1. Hero — headline, subheadline, two CTAs (Free SEO Audit, Discuss Project)
2. What We Cover — 7-card grid (On-Page, Technical, Keyword Research, Content, Local, AEO, GEO)
3. Our SEO Process — visual 5-step horizontal/vertical flow
4. Industries We Work With — brief tag/icon grid
5. Tools and Technologies — 3-column grid matching Preethi's declared tool set
6. Free SEO Audit Section — dedicated CTA block
7. FAQs — 5–7 questions, FAQPage schema
8. Contact / Enquiry — inline enquiry form with service-type pre-selection

**Metadata:**
- Title: `SEO Services in Coimbatore | On-Page, Technical & Local SEO | CampusCreatives`
- Description: `Grow your online visibility with professional SEO services in Coimbatore. We offer technical SEO, on-page SEO, keyword research, local SEO, content optimisation and AI search optimisation.`
- Canonical: `/services/seo-services`

**Schema:** Service (SEO), FAQPage, BreadcrumbList (Home > Services > SEO Services)

---

### Phase 4 — Specialist Profile Integration

**Decision required before implementation:**

Three options:

| Option | Description | Approval needed |
|---|---|---|
| A. Tools & Expertise section only | Add a "Tools We Use" and "Our SEO Expertise" block to the SEO page. No personal name, no photo. | No external approval needed |
| B. Named specialist card | Add Preethi's name, role and tools to a "Meet Our Team" section on the SEO page or the About page. No photo until approved. | Preethi's written consent |
| C. Full specialist profile page | `/services/seo-services/preethi` or `/team/preethi` with photo, bio and skill list | Preethi's written consent + photo rights |

**Recommendation:** Start with Option A immediately. Progress to Option B or C once Preethi provides written consent. The portfolio at preethy.campuscreatives.in can remain live independently.

**What must not appear on CampusCreatives without explicit approval:**
- Preethi's personal email (preethyy59@gmail.com)
- Her résumé content verbatim
- Achievement claims from EethalNad IT Solutions projects
- Her photo (image.jpg from portfolio)

---

### Phase 5 — SEO Case Studies

**Situation:** No approved SEO case studies exist for projects delivered by CampusCreatives.

**Short-term approach:** Create a case study framework with an "empty state" design that communicates capability without inventing data. Example: "Our SEO case studies will appear here as projects complete. We show real results with verified data — no invented traffic figures."

**Data structure for future case studies** (to be added to `src/data/portfolio.js` or a new `src/data/seoCaseStudies.js`):
```
{
  id, project, industry, url (if authorised), challenges[], targetKeywords[],
  strategy[], technicalImprovements[], contentImprovements[], tools[],
  results (only verified), evidence (screenshots, GSC data), approved: boolean
}
```

No case study is published without: a real project, documented results, and client permission.

---

### Phase 6 — CampusCreatives Own-Site SEO Improvements

**Homepage (`src/pages/Home.jsx`):**
- Update title to: `Website Development & SEO Services in Coimbatore | CampusCreatives`
- Update meta description to include SEO positioning
- Add "SEO Services" to the services overview section
- Add internal link to new `/services/seo-services`

**Services index (`src/pages/Services.jsx` + `src/data/services.js`):**
- Add SEO as a service category in `serviceCategories`
- Ensure the new SEO service slug appears in `SERVICE_ORDER`

**Digital Solutions page (`/services/digital-solutions`):**
- Retain as-is (it covers maintenance, hosting, analytics, general SEO)
- Add a cross-link: "For a dedicated SEO programme, see our SEO Services"

**Blog (`src/data/blog.js`):**
- Update existing local SEO post: add internal link to `/services/seo-services`
- Schedule 10 new blog posts from Phase 7 content calendar

**sitemap.xml (`public/sitemap.xml`):**
- Add `/services/seo-services` (priority 0.9)
- Add any new blog post URLs once written
- Add specialist profile URL if approved

---

### Phase 7 — Content Calendar

| # | Title | Primary keyword | Intent | Target page |
|---|---|---|---|---|
| 1 | How Much Does SEO Cost in Coimbatore? | SEO cost Coimbatore | Informational / commercial | `/services/seo-services` |
| 2 | On-Page SEO vs Technical SEO: What is the Difference? | on-page SEO vs technical SEO | Informational | `/services/seo-services` |
| 3 | Why Your Website Is Not Appearing on Google | website not on Google | Informational | `/services/seo-services` |
| 4 | How to Improve Your Google Search Rankings | improve Google rankings | Informational | `/services/seo-services` |
| 5 | Local SEO for Small Businesses in Coimbatore | local SEO Coimbatore small business | Local intent | `/services/seo-services` |
| 6 | What Is AEO and How Is It Different from SEO? | what is AEO | Informational | `/services/seo-services` |
| 7 | What Is GEO and How Does AI Search Work? | what is GEO AI search | Informational | `/services/seo-services` |
| 8 | Why Every Business Needs an SEO-Friendly Website | SEO friendly website | Informational | `/services/website-development` |
| 9 | Website SEO Audit Checklist | SEO audit checklist | Informational | `/services/seo-services` |
| 10 | Common Technical SEO Problems and How to Fix Them | technical SEO problems | Informational | `/services/seo-services` |

**Publishing cadence:** 1–2 posts per month. Existing blog category `SEO` already defined in `src/data/blog.js`. Add all new posts to that category.

---

### Phase 8 — Lead Generation Forms

**Existing contact infrastructure:** `src/components/forms/ContactForm.jsx`, `src/pages/Contact.jsx`

**New elements needed:**
- SEO audit request block on the SEO landing page (service type pre-filled)
- WhatsApp deep-link CTA for "Request SEO Consultation" using `whatsappLink()` from `src/lib/links.js` with a pre-filled message
- Add `serviceInterest` field to the contact form (dropdown or hidden field, pre-set from the page that links to it)
- Form success message should confirm expected response time

**What to preserve:**
- Existing email: `info@campuscreatives.in` (do not replace or supplement with Preethi's personal email)
- Existing WhatsApp number: +91 63748 52487

---

### Phase 9 — Design Guidelines for SEO Page

The SEO page must match the existing site — not look like a third-party SEO plugin's template.

**Palette:** Use existing CSS custom properties from `src/brand/tokens.js`. No new colour tokens needed.  
**Typography:** Follow existing heading hierarchy from `PageHero`, `SectionHeading`, `Container` components.  
**Components to reuse:** `Button`, `Badge`, `Card`, `SectionHeading`, `Container`, `Reveal`, `FaqAccordion`, `Breadcrumbs`, `PageHero`, `ServiceCard`  
**New visual elements needed:**
- SEO process stepper (horizontal on desktop, vertical on mobile) — adapt from `src/components/sections/Process.jsx` or build a lightweight version
- Tools grid (3-column, icon + label) — adapt from `src/components/visual/TechMarks.jsx` pattern
- SEO service cards for the 7 service areas — use existing `ServiceCard` component

---

### Phase 10 — Testing Checklist

After implementation, verify:

| Check | Method |
|---|---|
| New routes load without 404 | Manual browser test |
| Canonical tags correct | View source / DevTools |
| Title and meta description correct | DevTools |
| Service schema valid | Google Rich Results Test |
| FAQPage schema valid | Google Rich Results Test |
| BreadcrumbList schema valid | Google Rich Results Test |
| Organization schema still valid | Google Rich Results Test |
| sitemap.xml updated with new URLs | Direct URL access |
| robots.txt unchanged | Direct URL access |
| Mobile responsive | Chrome DevTools device mode |
| Enquiry form sends correctly | End-to-end test |
| WhatsApp CTA deep link works | Mobile device test |
| Internal links from existing pages to SEO page | Manual check |
| Existing service pages not broken | Spot-check 3–4 pages |
| Blog internal link to SEO page works | Check updated local SEO post |
| Production build passes | `npm run build` |
| No console errors on new pages | Chrome DevTools |
| Google Search Console compatibility | Submit URL for inspection (post-deploy) |

---

## Part 5 — What Needs Approval Before Implementation

| Item | Who approves | Status |
|---|---|---|
| This audit document | You (Hemalekha) | **Pending** |
| Preethi's name appearing on CampusCreatives | Preethi | **Pending** |
| Preethi's photo appearing on CampusCreatives | Preethi | **Pending** |
| Specialist profile page (Option B or C) | Preethi | **Pending** |
| Any SEO case study published | Client whose project it is | **Pending** |
| EethalNad client results cited as CampusCreatives work | Not to be done | **Blocked** |
| Homepage title change (affects primary keyword positioning) | You | Decide before Phase 6 |

---

## Part 6 — What Does Not Change

The following must remain untouched throughout implementation:

- All 10 existing service pages and their content
- Existing portfolio projects
- Existing blog posts (except adding internal links)
- Contact details: `info@campuscreatives.in`, +91 63748 52487
- Site configuration in `src/config/site.js` (founder, description, location)
- Brand identity, colour tokens, typography
- Legal pages
- Demo routes (`/demo/api`, `/demo/crm`, `/demo/hrm`)
- Existing schema on live pages

---

## Part 7 — File Creation Summary (Post-Approval)

| File | Action | Purpose |
|---|---|---|
| `src/pages/SeoServices.jsx` | Create | Dedicated SEO landing page |
| `src/data/services.js` | Edit — append | Add SEO service entry with all required fields |
| `src/App.jsx` | Edit — add route | Register `/services/seo-services` |
| `src/config/site.js` | Edit — optional | Add SEO CTA labels |
| `public/sitemap.xml` | Edit | Add new SEO page URLs |
| `src/data/blog.js` | Edit — append | Add up to 10 SEO blog posts per calendar |
| `src/pages/Home.jsx` | Edit | Link to SEO services, update metadata |
| `src/pages/ServiceDetail.jsx` or `src/pages/Services.jsx` | Verify | Ensure new SEO slug appears in services listing |
| `src/pages/About.jsx` | Edit (if specialist approved) | Add team/specialist section |
| `src/components/forms/ContactForm.jsx` | Edit | Add service-interest field |

---

## Summary

CampusCreatives has a solid technical foundation: clean React SPA, well-structured data files, Schema.org implementation, and an SEO-aware build. The main gap is that SEO as a full professional service offering has no dedicated home — it lives as a few bullet points inside the broader Digital Solutions page.

Preethi's portfolio demonstrates clear on-page SEO, content, AEO and GEO expertise with the right tool stack. The integration path is straightforward: her skills describe exactly what the new service page will offer. The constraint is ensuring nothing from her personal portfolio or current employment is republished under CampusCreatives without her written consent.

**Recommended first step once approved:** Build the SEO service page (`/services/seo-services`) and update the sitemap and nav — this is the highest-impact change and requires no external approvals.

---

*Implementation begins only after this document is reviewed and approved.*
