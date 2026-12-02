/**
 * Service catalogue.
 *
 * Single source of truth for the services listing page, the services
 * dropdown in the navbar, the homepage services grid, the footer and every
 * `/services/:slug` detail page.
 *
 * `icon` is a *string* (not a component) so this file can be imported by the
 * Node sitemap generator. Icons are resolved via `ServiceIcon`.
 *
 * Copy rule: describe only what is genuinely included. No feature is listed
 * here that CampusCreatives does not actually deliver.
 */

export const services = [
  {
    slug: 'business-website-development',
    title: 'Business Website Development',
    shortTitle: 'Business Websites',
    icon: 'Briefcase',
    category: 'Business Website',
    featured: true,
    tagline: 'A credible, professional website that explains your business and turns visitors into enquiries.',
    metaDescription:
      'Business website development for companies and growing teams — responsive design, clear content structure, fast loading and SEO-friendly markup.',
    overview: [
      'A business website is often the first impression a customer gets — often before they speak to anyone. Our job is to make sure that impression is accurate, fast and credible.',
      'We design and build your site around the questions your customers actually ask: what you do, who you serve, what it costs, and how to get in touch. Every section earns its place by answering one of those questions.',
      'The result is a website you can hand to customers, add to your proposals and point to from your social profiles — built on a modern MERN Stack foundation that is fast, secure and easy to update.',
    ],
    problems: [
      {
        title: 'Your business looks smaller than it is',
        description:
          'No website, or an outdated one, quietly undersells the work you have already done. Customers assume you are less established than you are.',
      },
      {
        title: 'Enquiries get lost',
        description:
          'When the only call to action is a buried email address, most visitors leave without contacting you. A clear, repeated path to enquiry fixes this.',
      },
      {
        title: 'Your site does not work on phones',
        description:
          'A large share of your traffic is on a phone. A site that scrolls sideways or has tiny tap targets loses those visitors immediately.',
      },
      {
        title: 'Nobody can find you on Google',
        description:
          'Without proper structure, titles and metadata, your pages stay invisible for the searches that matter to you most.',
      },
    ],
    features: [
      {
        title: 'Responsive layout',
        description: 'Designed and tested from 320px up to 1920px so the site reads well on every screen size.',
      },
      {
        title: 'Content-first page structure',
        description: 'Home, About, Services, Contact and any pages your business actually needs — no filler.',
      },
      {
        title: 'Clear calls to action',
        description: 'Prominent, consistent buttons that route visitors toward enquiry.',
      },
      {
        title: 'Contact and enquiry forms',
        description: 'Validated forms with spam protection and real delivery to your inbox.',
      },
      {
        title: 'SEO-friendly foundation',
        description: 'Semantic markup, unique metadata, canonical URLs and a sitemap from day one.',
      },
      {
        title: 'Performance tuned',
        description: 'Optimised assets, lazy-loaded media and code-split builds for quick loads on mobile data.',
      },
      {
        title: 'Analytics ready',
        description: 'Google Analytics 4 wired in once you provide your measurement ID.',
      },
      {
        title: 'Documentation and handover',
        description: 'You get a walkthrough plus documentation for the parts you will maintain yourself.',
      },
    ],
    deliverables: [
      'Multi-page responsive website',
      'Mobile navigation with an accessible drawer menu',
      'Validated enquiry form',
      'SEO metadata and structured data',
      'sitemap.xml and robots.txt',
      'Deployment on your hosting or Vercel',
      'Handover documentation',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Node.js', 'Express', 'MongoDB'],
    timeline: 'Typically 1–3 weeks depending on the number of pages and how quickly content is supplied.',
    process: [
      { step: 1, title: 'Understand your business', description: 'We talk through your services, your customers and what you want the site to achieve.' },
      { step: 2, title: 'Plan & design', description: 'We map the pages, write the content outline and produce the visual direction before any code.' },
      { step: 3, title: 'Development', description: 'We build the site in React, keeping the component structure clean and reusable.' },
      { step: 4, title: 'Testing & quality check', description: 'Responsive, cross-browser, form, accessibility and speed checks before anything goes live.' },
      { step: 5, title: 'Launch & support', description: 'We deploy, verify the live site and stay available for fixes after handover.' },
    ],
    faqs: [
      {
        q: 'How long does a business website take?',
        a: 'Most business sites take one to three weeks. The main variable is how many pages you need and how quickly content, logos and images are supplied. We agree a timeline before we start.',
      },
      {
        q: 'Will I be able to update the content myself?',
        a: 'Where the content is simple, we set up an easy-to-edit setup and show you how it works during handover. Where the content is more complex, we handle updates for you on an ongoing basis.',
      },
      {
        q: 'Do you write the website copy?',
        a: 'We can write or rewrite the copy as part of the project. If you would rather write it yourself, we will give you a clear outline of what belongs on each page so nothing is missed.',
      },
      {
        q: 'Can you work with an existing logo and brand colours?',
        a: 'Yes. We build the design system around your existing brand assets so the site looks like it belongs to your business.',
      },
      {
        q: 'Do you host the website?',
        a: 'We can set up hosting and a domain for you, or deploy to a platform you already use. You own the domain and hosting account either way.',
      },
    ],
  },

  {
    slug: 'ecommerce-website-development',
    title: 'E-commerce Website Development',
    shortTitle: 'E-commerce',
    icon: 'ShoppingBag',
    category: 'E-commerce',
    featured: true,
    tagline: 'Online stores that make browsing and buying feel effortless on any device.',
    metaDescription:
      'E-commerce website development with product listings, cart, checkout flow and mobile-first design — built to turn browsing into orders.',
    overview: [
      'An online store has one job: remove friction between a customer finding a product and paying for it. Every extra click, confusing label or slow-loading image costs you sales.',
      'We build stores with a clear catalogue, straightforward product pages and a checkout flow that asks for nothing it does not need. Mobile matters most — most of your traffic will arrive on a phone.',
      'Orders, inventory and customer records are handled through a proper backend rather than being hard-coded, so you can run the store rather than just publish it.',
    ],
    problems: [
      {
        title: 'The cart flow loses people',
        description: 'Confusing buttons, surprise costs at the last step and unclear totals cause abandonment before payment.',
      },
      {
        title: 'Product pages do not sell',
        description: 'Missing images, thin descriptions and no clear call to action leave visitors with nothing to act on.',
      },
      {
        title: 'Stock and orders are hard to manage',
        description: 'Updating products by editing code means mistakes, delays and a real risk of selling something you have run out of.',
      },
      {
        title: 'The store feels slow on mobile',
        description: 'Heavy product imagery and a slow frontend are the two most common causes of mobile cart abandonment.',
      },
    ],
    features: [
      {
        title: 'Product catalogue & categories',
        description: 'A structured catalogue with categories, filters and search that stays quick as your range grows.',
      },
      {
        title: 'Product detail pages',
        description: 'Clear imagery, descriptions, pricing, stock status and a prominent add-to-cart action.',
      },
      {
        title: 'Cart & checkout flow',
        description: 'A short, predictable checkout that shows totals early and asks for no unnecessary details.',
      },
      {
        title: 'Order management backend',
        description: 'A Node and MongoDB backend to manage products, stock levels and orders.',
      },
      {
        title: 'Admin-friendly product updates',
        description: 'Products are managed as data, so day-to-day updates do not require code changes.',
      },
      {
        title: 'Payment gateway integration',
        description: 'Razorpay, Stripe or another gateway of your choice, wired to the order flow.',
      },
      {
        title: 'Mobile-first storefront',
        description: 'Designed mobile-first because that is where most of your customers will actually buy.',
      },
      {
        title: 'SEO for product pages',
        description: 'Structured product data so your listings can appear in richer search results.',
      },
    ],
    deliverables: [
      'Storefront with catalogue and categories',
      'Product listing and detail pages',
      'Cart and checkout flow',
      'Order management backend',
      'Payment gateway integration',
      'Product structured data',
      'Admin documentation',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Razorpay / Stripe'],
    timeline: 'Typically 3–5 weeks depending on catalogue size and payment provider.',
    process: [
      { step: 1, title: 'Catalogue & checkout scope', description: 'We define the products, variants, shipping rules and payment flow up front.' },
      { step: 2, title: 'Store design', description: 'We design the storefront, product pages and checkout screens before building.' },
      { step: 3, title: 'Build storefront & backend', description: 'React front end with a Node and MongoDB API handling catalogue, cart and orders.' },
      { step: 4, title: 'Payment & device testing', description: 'We test the full purchase flow on real devices and verify payments end to end.' },
      { step: 5, title: 'Launch & handover', description: 'We deploy, check the live store and show you how to manage products and orders.' },
    ],
    faqs: [
      {
        q: 'Which payment gateway do you support?',
        a: 'Razorpay and Stripe are the usual choices for Indian businesses, and we can integrate others if you already have a merchant account. We will advise on the best fit for your business.',
      },
      {
        q: 'Can I add or edit products after launch?',
        a: 'Yes. Products are managed as data through an admin interface, so adding stock, changing prices or editing descriptions does not require a code change.',
      },
      {
        q: 'Will the store handle growth in products?',
        a: 'Yes. The catalogue is built around categories and filtering so it stays usable as the number of products grows, and we can add pagination, search and caching as needed.',
      },
      {
        q: 'Do you handle shipping and taxes?',
        a: 'We build in the rules you specify — shipping tiers, tax calculation and order states are all configurable. Payment gateway fees are separate and set by the gateway itself.',
      },
      {
        q: 'Do you provide training?',
        a: 'Yes. You get a recorded walkthrough or a live session covering product management, orders and the content areas you will edit yourself.',
      },
    ],
  },

  {
    slug: 'portfolio-website-development',
    title: 'Portfolio Website Development',
    shortTitle: 'Portfolio',
    icon: 'Palette',
    category: 'Portfolio',
    featured: true,
    tagline: 'A personal site that presents your work with the polish it deserves.',
    metaDescription:
      'Portfolio website development for designers, developers, photographers and creatives — designed to put your best work in front of people.',
    overview: [
      'A portfolio is a sales tool, not a gallery. It has to make someone stop, understand what you do and get in touch — in that order.',
      'We build portfolio sites where the work is the focus: fast-loading images, clean typography, project detail pages that tell a story, and a clear path to contact you.',
      'The structure is easy to extend, so adding your next project takes minutes rather than a rebuild.',
    ],
    problems: [
      {
        title: 'Your best work is buried',
        description: 'Visitors cannot tell which pieces to look at first, so they scan a thumbnail grid and leave.',
      },
      {
        title: 'The site says nothing about you',
        description: 'Without context, a strong image reads as an average one — people need to know what you do before they value the work.',
      },
      {
        title: 'Images make the page crawl',
        description: 'Unoptimised photos are the single biggest cause of slow portfolio pages, and slow pages lose clients.',
      },
      {
        title: 'There is no way to get hired',
        description: 'Contact details in a footer nobody scrolls to is not a pipeline.',
      },
    ],
    features: [
      {
        title: 'Featured project layouts',
        description: 'Purpose-built layouts that give each project the space it needs to land.',
      },
      {
        title: 'Project detail pages',
        description: 'Every project gets its own page with context, images and an outcome.',
      },
      {
        title: 'Category & tag filtering',
        description: 'Visitors filter by discipline so they reach relevant work immediately.',
      },
      {
        title: 'Optimised image pipeline',
        description: 'Responsive images with lazy loading and modern formats so galleries stay fast.',
      },
      {
        title: 'About and contact sections',
        description: 'Your background, availability and a direct route to hire you.',
      },
      {
        title: 'Social sharing metadata',
        description: 'Shared links render proper previews on WhatsApp, LinkedIn and X.',
      },
      {
        title: 'Easy project additions',
        description: 'Add a new project by appending one entry to a single data file.',
      },
    ],
    deliverables: [
      'Portfolio homepage with featured work',
      'Project detail pages',
      'Category and tag filtering',
      'About and contact sections',
      'Optimised, responsive image handling',
      'Social sharing metadata',
      'Deployment and handover',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Framer Motion / Motion'],
    timeline: 'Typically 1–2 weeks for a focused portfolio of up to 8–10 projects.',
    process: [
      { step: 1, title: 'Review your work', description: 'You send your projects and images. We decide what leads and what supports.' },
      { step: 2, title: 'Design direction', description: 'We design the homepage and one project page to set the visual language.' },
      { step: 3, title: 'Build', description: 'We develop the components, project templates and filtering.' },
      { step: 4, title: 'Polish & test', description: 'Image optimisation, scroll behaviour, mobile checks and accessibility pass.' },
      { step: 5, title: 'Launch', description: 'We deploy it, verify it live and hand over the project data file.' },
    ],
    faqs: [
      {
        q: 'How many projects should I send?',
        a: 'Six to ten strong pieces beats twenty mixed ones. If you have more, we can load the first set and you can add the rest yourself after launch.',
      },
      {
        q: 'Can I add projects myself later?',
        a: 'Yes. Every project is one entry in a single data file. You add the title, description, images and tags, and it appears in the grid and filters automatically.',
      },
      {
        q: 'Will large images slow it down?',
        a: 'We handle that. Images are resized, compressed and served responsively, with lazy loading below the fold so the first view loads fast even on mobile data.',
      },
      {
        q: 'Do I need to provide a domain?',
        a: 'If you do not have one, we can register a domain and set up hosting for you as part of the project.',
      },
    ],
  },

  {
    slug: 'landing-page-development',
    title: 'Landing Page Development',
    shortTitle: 'Landing Pages',
    icon: 'Rocket',
    category: 'Landing Page',
    featured: false,
    tagline: 'One focused page built to turn a specific audience into a specific action.',
    metaDescription:
      'Landing page development for campaigns, launches and promotions — a single focused page designed and built to convert visitors into leads.',
    overview: [
      'A landing page has a single job: convince one specific audience to do one specific thing. Everything that does not serve that goal comes out.',
      'We build landing pages with a clear promise in the headline, evidence in the body and a low-friction action — whether that is a form, a booking, a purchase or a direct message.',
      'Because a landing page is usually tied to a campaign, we build it to be updated quickly as your offer changes.',
    ],
    problems: [
      {
        title: 'Your ad traffic lands on the homepage',
        description: 'Homepages answer many questions at once. A campaign needs a page that answers one question immediately.',
      },
      {
        title: 'The page describes features, not outcomes',
        description: 'People do not buy features. They buy the result those features produce for them.',
      },
      {
        title: 'Too many actions compete',
        description: 'Six buttons on one page means six chances to lose the visitor. One clear action converts better.',
      },
      {
        title: 'No way to measure it',
        description: 'Without conversion tracking, you cannot tell whether the page worked or the traffic was wrong.',
      },
    ],
    features: [
      {
        title: 'Single focused message',
        description: 'Headline, subheadline and supporting proof written around one audience and one action.',
      },
      {
        title: 'Conversion-focused layout',
        description: 'A deliberate visual order that leads the eye from promise to proof to action.',
      },
      {
        title: 'Social proof blocks',
        description: 'Testimonial, client logo or trust signals placed where they answer the doubt that stops a purchase.',
      },
      {
        title: 'Enquiry or booking form',
        description: 'A short, validated form — fewer fields means more completions.',
      },
      {
        title: 'Mobile-first build',
        description: 'Designed for the phone in the visitor’s hand, because that is where paid traffic converts.',
      },
      {
        title: 'Fast load times',
        description: 'Minimal dependencies so the page loads quickly even on a slow mobile connection.',
      },
      {
        title: 'Analytics & event tracking',
        description: 'GA4 ready, plus tracked events for the key actions so you can see what converts.',
      },
    ],
    deliverables: [
      'Single-page landing site',
      'Enquiry or booking form',
      'Mobile-first responsive design',
      'SEO metadata and social sharing tags',
      'Analytics-ready event structure',
      'Deployment',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Motion'],
    timeline: 'Typically 5–10 days from approved content.',
    process: [
      { step: 1, title: 'Define the audience & action', description: 'Who this page is for and exactly what they should do when they land.' },
      { step: 2, title: 'Message & outline', description: 'We draft the page flow and confirm the copy before design.' },
      { step: 3, title: 'Design & build', description: 'We design the page and build it as a fast, focused React page.' },
      { step: 4, title: 'Test the funnel', description: 'We check the form end to end, test on mobile and confirm the analytics events fire.' },
      { step: 5, title: 'Publish & iterate', description: 'We go live and you can request changes as campaign results come in.' },
    ],
    faqs: [
      {
        q: 'Do you write the copy?',
        a: 'We can draft the copy if you supply the raw material about your offer. You will always approve the final wording before we build.',
      },
      {
        q: 'How many forms or offers can a page have?',
        a: 'One primary action works best. If you need a secondary option, we will test whether it helps or simply splits attention.',
      },
      {
        q: 'Can you build ad variants?',
        a: 'Yes. Multiple versions of the same landing page for different campaigns or audiences can share the same components.',
      },
      {
        q: 'Will it work with my ads?',
        a: 'Yes. We can match the page to the ad’s promise, and add tracking parameters so you can see performance per campaign.',
      },
    ],
  },

  {
    slug: 'restaurant-website-development',
    title: 'Restaurant Website Development',
    shortTitle: 'Restaurants',
    icon: 'UtensilsCrossed',
    category: 'Restaurant',
    featured: false,
    tagline: 'A website that makes guests hungry — and makes it easy to find you and book.',
    metaDescription:
      'Restaurant website development with an appetising design, digital menu, table booking, location map and Google-friendly local SEO.',
    overview: [
      'For a restaurant, the website has two jobs: make people want to eat there, and make it effortless to find, call or book.',
      'We build restaurant sites where the food leads. Menus are readable on a phone in a dim room, hours and location are always one tap away, and the design carries the personality of the place.',
      'Local search is a large part of how restaurants are found, so we build in the structured data and location details that help you appear in map and search results.',
    ],
    problems: [
      {
        title: 'Your menu is a PDF',
        description: 'A PDF menu is hard to read on a phone, cannot be searched, and does nothing for local search visibility.',
      },
      {
        title: 'Guests cannot find your hours',
        description: 'If opening hours are not on the first screen, many people simply do not come.',
      },
      {
        title: 'Bookings get lost in DMs',
        description: 'Scrolling through comment threads for a table reservation wastes staff time and loses guests.',
      },
      {
        title: 'You are invisible in map searches',
        description: 'Missing location and menu structured data means Google has little to show for your listing.',
      },
    ],
    features: [
      {
        title: 'Appetising visual design',
        description: 'Photography-forward layout, warm palette treatment and typography that reads well on a phone.' },
      {
        title: 'Digital menu',
        description: 'Dishes, categories, descriptions and prices in a searchable format — easy to update when the menu changes.' },
      {
        title: 'Table booking form',
        description: 'A reservation form for date, time and party size that reaches you directly.' },
      {
        title: 'Hours & location',
        description: 'Opening hours, address, embedded map and one-tap directions on every page.' },
      {
        title: 'Click-to-call & WhatsApp',
        description: 'Direct contact buttons that work instantly on mobile.' },
      {
        title: 'Gallery',
        description: 'A photo gallery of dishes and the space, optimised so it stays fast.' },
      {
        title: 'Local SEO foundations',
        description: 'Restaurant, menu and address structured data to support map and local search visibility.' },
      {
        title: 'Review links',
        description: 'Prominent links to your Google reviews so ratings keep growing.' },
    ],
    deliverables: [
      'Restaurant website with homepage, menu, about and contact pages',
      'Searchable digital menu',
      'Table reservation form',
      'Embedded map and click-to-call buttons',
      'Restaurant and menu structured data',
      'Photo gallery with optimisation',
      'Deployment and handover',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    timeline: 'Typically 1–2 weeks for a site with a full menu.',
    process: [
      { step: 1, title: 'Menu & brand review', description: 'We take your current menu, photos and brand details and plan the structure around them.' },
      { step: 2, title: 'Design the experience', description: 'We design the look and feel, prioritising how the food and the key details are presented.' },
      { step: 3, title: 'Build the site', description: 'We build the pages, the menu system and the booking form.' },
      { step: 4, title: 'Mobile check', description: 'We test the site on phone sizes specifically, because that is how most guests will open it.' },
      { step: 5, title: 'Launch & handover', description: 'We deploy, verify the live site and show you how to update the menu.' },
    ],
    faqs: [
      {
        q: 'How do I update the menu when prices change?',
        a: 'The menu is managed as data. You update items and prices in one place and the change appears across the site immediately.',
      },
      {
        q: 'Can guests book a table directly?',
        a: 'The booking form collects the date, time, party size and contact details and sends them to you for confirmation. If you would rather use an existing booking platform, we can link or embed it.',
      },
      {
        q: 'Will it show up on Google Maps?',
        a: 'We build in the address, map and restaurant structured data that support local search, and make sure your Google Business Profile details match the site exactly.',
      },
      {
        q: 'Can you add a delivery or takeaway integration?',
        a: 'Yes. We can link to your existing delivery platform or build ordering in, depending on what you already use.',
      },
    ],
  },

  {
    slug: 'website-redesign',
    title: 'Website Redesign',
    shortTitle: 'Redesign',
    icon: 'RefreshCw',
    category: 'Redesign',
    featured: true,
    tagline: 'Your current site is not the problem. It is just no longer working for you.',
    metaDescription:
      'Website redesign that keeps what works, fixes what does not, and rebuilds your site around speed, clarity and conversion.',
    overview: [
      'Most redesigns are not needed because a site looks dated. They are needed because the site no longer reflects the business, no longer loads fast, or no longer produces enquiries.',
      'We start by auditing what you have — speed, structure, mobile experience, search visibility and how well the current site supports conversions. Then we keep what works and rebuild what does not.',
      'You get a site that feels like a considered upgrade rather than a different website with your name on it.',
    ],
    problems: [
      {
        title: 'It looks like it belongs to another decade',
        description: 'A dated design quietly signals that the business is not keeping up, even when the work is excellent.' },
      {
        title: 'It is slow, and speed is costing you',
        description: 'Heavy pages and unoptimised images mean visitors leave before they see what you offer.' },
      {
        title: 'The content was written once and never revisited',
        description: 'Old services, old pricing and outdated copy make customers doubt the rest of the site.' },
      {
        title: 'It does not work on mobile',
        description: 'A site designed desktop-first and squeezed onto a phone is difficult to read and easy to abandon.' },
      {
        title: 'It is hard to update',
        description: 'Every small change requires a developer, so the site stays as it was the day it launched.' },
    ],
    features: [
      {
        title: 'Full site audit',
        description: 'A written review of speed, structure, mobile usability, accessibility and SEO before we start.' },
      {
        title: 'Fresh visual identity',
        description: 'A redesign that suits the business today — not a template with the colours swapped.' },
      {
        title: 'Content refresh',
        description: 'Rewriting, restructuring and reorganising the copy so it says what you mean.' },
      {
        title: 'Performance rebuild',
        description: 'Leaner assets, code splitting and lazy loading for a measurably faster site.' },
      {
        title: 'Mobile-first layout',
        description: 'Designed for the phone first, then scaled up to desktop.' },
      {
        title: 'SEO migration care',
        description: 'Redirects and structure carried across so your existing search rankings are not lost.' },
      {
        title: 'Modern, maintainable build',
        description: 'A React codebase that is easy to extend — no more paying a developer for a text change.' },
      {
        title: 'Analytics baseline',
        description: 'Performance and event tracking in place so you can see the difference after launch.' },
    ],
    deliverables: [
      'Site audit with findings and recommendations',
      'Redesigned responsive website',
      'Rewritten and reorganised content',
      'SEO redirect map',
      'Performance optimisation',
      'Analytics setup',
      'Deployment and handover',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Motion'],
    timeline: 'Typically 2–4 weeks depending on site size and how much content needs rewriting.',
    process: [
      { step: 1, title: 'Audit the current site', description: 'We review what exists and list what is working, what is not and what is worth keeping.' },
      { step: 2, title: 'Agree the direction', description: 'We present the redesign plan and confirm what stays, what goes and what is new.' },
      { step: 3, title: 'Design & build', description: 'New design and a clean React build, reusing proven content where it still serves.' },
      { step: 4, title: 'Test & migrate', description: 'Quality checks, redirect mapping and a full pass before switching over.' },
      { step: 5, title: 'Launch & compare', description: 'We go live, monitor for regressions and compare performance against the old site.' },
    ],
    faqs: [
      {
        q: 'Will my Google rankings drop during the redesign?',
        a: 'Not if it is done properly. We keep your URLs stable, carry over page titles and descriptions, map every old URL to a new one and install redirects so no link or ranking is lost.',
      },
      {
        q: 'Can we keep the same content?',
        a: 'We can, but we will flag what needs rewriting — usually the homepage, the about page and anything about services that has changed.',
      },
      {
        q: 'Do you redesign in stages?',
        a: 'We can. A staged redesign lets us launch the highest-traffic pages first, learn from real traffic and roll the rest out behind it.',
      },
      {
        q: 'What if I like the current site?',
        a: 'Then we will focus on performance, mobile and structure rather than appearance. Not every redesign needs a new look to be worth doing.',
      },
    ],
  },

  {
    slug: 'seo-services',
    title: 'SEO Services',
    shortTitle: 'SEO',
    icon: 'Search',
    category: 'SEO',
    featured: true,
    tagline: 'Be found for the searches that bring you customers — not just the ones that bring traffic.',
    metaDescription:
      'SEO services for small businesses: technical foundations, on-page optimisation, local search and content structure that helps the right people find you.',
    overview: [
      'SEO is the practice of making a website easier to find and easier to trust for the people searching for what you offer. It is slower than advertising and it compounds — which is exactly why it is worth doing properly.',
      'We work on the fundamentals first: a technically sound site that search engines can crawl, pages with clear metadata, a site structure that matches how customers search, and content that answers real questions.',
      'For local businesses we also focus on map and local listings, because for many customers that is where the decision actually happens.',
    ],
    problems: [
      {
        title: 'You are invisible on Google',
        description: 'Your competitors rank for the searches that bring them business, and you are not on the page.' },
      {
        title: 'Your pages rank for the wrong things',
        description: 'Getting traffic that never converts costs you time and money without producing revenue.' },
      {
        title: 'Nobody can find you locally',
        description: 'If you are not appearing in map results when someone searches near you, you are losing nearby customers.' },
      {
        title: 'Search engines cannot read your site properly',
        description: 'Broken links, missing metadata and a confusing structure all work against your visibility.' },
      {
        title: 'Content has gone stale',
        description: 'Old pages about services you no longer offer dilute your relevance and confuse visitors.' },
    ],
    features: [
      {
        title: 'Technical SEO foundations',
        description: 'Site speed, mobile friendliness, crawlability, redirects, sitemaps and robots directives.' },
      {
        title: 'On-page optimisation',
        description: 'Unique title tags, meta descriptions, heading structure and internal linking for every key page.' },
      {
        title: 'Keyword and intent research',
        description: 'We map the searches your customers make and what they actually want to find.' },
      {
        title: 'Local SEO',
        description: 'Optimisation for map and local results, including location and business structured data.' },
      {
        title: 'Structured data',
        description: 'Schema markup for your business, services, articles and product information.' },
      {
        title: 'Content recommendations',
        description: 'A prioritised list of pages to write or improve, based on what is missing for your audience.' },
      {
        title: 'Performance improvements',
        description: 'The technical work that directly affects both rankings and how long visitors stay.' },
      {
        title: 'Clear reporting',
        description: 'Plain-language reporting on what changed, what improved and what to do next.' },
    ],
    deliverables: [
      'SEO audit with prioritised action list',
      'Technical fixes and structured data implementation',
      'On-page optimisation across key pages',
      'Local search optimisation',
      'Sitemap, robots.txt and canonical configuration',
      'Content and keyword recommendations',
      'Performance report against agreed metrics',
    ],
    tech: ['Google Search Console', 'Google Analytics 4', 'Lighthouse', 'Schema.org', 'React'],
    timeline: 'Technical fixes are usually live within the first two weeks; ongoing work continues monthly.',
    process: [
      { step: 1, title: 'Audit', description: 'Technical, on-page, local and competitor review to establish a baseline.' },
      { step: 2, title: 'Prioritise', description: 'We separate quick wins from structural work so effort goes where it has the most impact.' },
      { step: 3, title: 'Implement', description: 'Metadata, structure, schema, speed and internal linking changes go live.' },
      { step: 4, title: 'Content', description: 'We map and write the content that targets the gaps we found.' },
      { step: 5, title: 'Measure & refine', description: 'We track results in Search Console and adjust based on what the data shows.' },
    ],
    faqs: [
      {
        q: 'How long does SEO take to show results?',
        a: 'Technical fixes can improve things within a few weeks. Competitive keyword positions typically take three to six months of consistent work. Anyone promising page one next week is overpromising.',
      },
      {
        q: 'Do you guarantee rankings?',
        a: 'No. No honest SEO provider can guarantee specific rankings — search engines decide. We guarantee the work is done properly, the fixes are live and you get honest reporting on progress.',
      },
      {
        q: 'Do you write content?',
        a: 'We can. Content that targets the searches your customers make is one of the highest-impact parts of SEO, and we can write or optimise it for you.',
      },
      {
        q: 'Is local SEO different?',
        a: 'Yes — it focuses on map listings, location pages and proximity signals. For a business serving a specific area it is usually the fastest route to visible results.',
      },
    ],
  },

  {
    slug: 'domain-hosting-setup',
    title: 'Domain & Hosting Setup',
    shortTitle: 'Domain & Hosting',
    icon: 'Server',
    category: 'Domain & Hosting',
    featured: false,
    tagline: 'Your address on the internet — registered properly, hosted securely, set up correctly.',
    metaDescription:
      'Domain registration, hosting, DNS, SSL and deployment setup for your website, handled end to end with accounts owned by you.',
    overview: [
      'A domain is your address on the internet. A host is the place your files live. Getting those two set up properly — with a valid certificate, sensible DNS and a working mail setup — is what makes a website trustworthy and accessible.',
      'We handle the whole chain: finding the right domain, choosing hosting that fits your traffic, pointing DNS correctly, installing SSL, deploying the build and keeping everything backed up.',
      'Every account is created in your name and the credentials are yours. If you ever work with another developer, there is no lock-in.',
    ],
    problems: [
      {
        title: 'You do not have a domain yet',
        description: 'Using a free subdomain looks unfinished and makes it harder to build trust with customers.' },
      {
        title: 'Your hosting is slow or unreliable',
        description: 'Slow servers and shared hosting plans are a common reason a good site still performs badly.' },
      {
        title: 'The browser shows a security warning',
        description: 'A missing or expired SSL certificate makes visitors think your site is unsafe — and many leave immediately.' },
      {
        title: 'Email on your domain does not work',
        description: 'Sending from a free personal mailbox loses credibility, and broken contact forms send enquiries nowhere.' },
      {
        title: 'You are locked in',
        description: 'Accounts registered under someone else’s name means you cannot move hosts without a fight.' },
    ],
    features: [
      {
        title: 'Domain search & registration',
        description: 'We check available names, register the one you want and set it up on your behalf.' },
      {
        title: 'Hosting recommendation',
        description: 'Hosting matched to your site’s needs and realistic traffic, without paying for capacity you will not use.' },
      {
        title: 'DNS configuration',
        description: 'Nameservers, records and routing set up correctly, including any third-party services you use.' },
      {
        title: 'SSL / HTTPS',
        description: 'A valid certificate installed and renewed, with the site redirected to secure HTTPS.' },
      {
        title: 'Business email setup',
        description: 'Mail sending and receiving on your own domain, so enquiries reach hello@campuscreatives.in-style addresses.' },
      {
        title: 'Deployment configuration',
        description: 'Build settings, environment variables and a working production deployment.' },
      {
        title: 'Backups & uptime basics',
        description: 'Automatic backups and a clear plan for restoring the site if something goes wrong.' },
      {
        title: 'Ownership handover',
        description: 'Accounts created in your name with full credentials handed over.' },
    ],
    deliverables: [
      'Registered domain in your name',
      'Configured hosting account',
      'Valid SSL certificate with HTTPS redirect',
      'DNS and mail records configured',
      'Production deployment',
      'Backup configuration',
      'Access credentials and documentation',
    ],
    tech: ['Vercel', 'Netlify', 'Cloudflare DNS', 'Namecheap / GoDaddy', 'Google Workspace'],
    timeline: 'Usually 1–3 days, largely dependent on domain availability and DNS propagation.',
    process: [
      { step: 1, title: 'Requirements', description: 'We confirm the domain name, hosting needs and any email addresses you want.' },
      { step: 2, title: 'Register & configure', description: 'We purchase the domain, set up hosting and point the DNS records correctly.' },
      { step: 3, title: 'Secure', description: 'SSL installed, HTTPS enforced and email configured for your domain.' },
      { step: 4, title: 'Deploy', description: 'The site is deployed and every route is verified on the live domain.' },
      { step: 5, title: 'Hand over', description: 'You receive the login details and a note on how everything fits together.' },
    ],
    faqs: [
      {
        q: 'How much does a domain cost?',
        a: 'Most .com and .in domains land in the low hundreds of rupees per year, and the exact figure depends on the extension. Hosting and SSL are separate and quoted individually.',
      },
      {
        q: 'Do I own the domain and hosting?',
        a: 'Yes. Everything is registered in your name and you receive full access. We manage it on your behalf, but it is never locked away from you.',
      },
      {
        q: 'Which hosting should I choose?',
        a: 'For a typical business site, a managed platform such as Vercel or Netlify is fast, reliable and inexpensive at low traffic. We will recommend an option that fits your site rather than the most expensive plan.',
      },
      {
        q: 'What happens if I move to another provider later?',
        a: 'Because the accounts are yours, moving is straightforward. The only thing tied to us is a DNS change, which takes effect once the new host is ready.',
      },
    ],
  },

  {
    slug: 'custom-web-applications',
    title: 'Custom Web Applications',
    shortTitle: 'Web Apps',
    icon: 'CodeXml',
    category: 'Web Application',
    featured: false,
    tagline: 'When a website is not enough — build the tool that runs the work.',
    metaDescription:
      'Custom web application development on the MERN Stack — dashboards, booking systems, internal tools and portals built around how your business actually operates.',
    overview: [
      'Some problems cannot be solved with a set of static pages. If your team loses hours every week copying data between spreadsheets, or your customers need to log in and manage something, you need an application.',
      'We build custom web applications with a React interface and a Node and MongoDB backend — dashboards, booking systems, internal tools, portals and admin panels.',
      'Because you own the code and the database, the application keeps working and keeps evolving. It does not become a black box you cannot change.',
    ],
    problems: [
      {
        title: 'Your team repeats the same manual work',
        description: 'Copying details between spreadsheets and retyping them into other systems burns hours every single week.' },
      {
        title: 'Customers need a login',
        description: 'If people need to track an order, download an invoice or manage bookings, they need accounts and protected pages.' },
      {
        title: 'Your existing tools do not talk to each other',
        description: 'The gap between your CRM, your storefront and your accounting is where mistakes and delays come from.' },
      {
        title: 'Spreadsheets have hit their limit',
        description: 'When the data gets complicated enough that formulas break, a real database is the sensible next step.' },
      {
        title: 'You are locked into a platform',
        description: 'Some platforms make simple changes expensive or impossible. Custom code stays yours.' },
    ],
    features: [
      {
        title: 'Custom React interface',
        description: 'A purpose-built interface designed around the exact tasks your users need to complete.' },
      {
        title: 'Node and MongoDB backend',
        description: 'A REST API with a proper data model, so information is stored once and used everywhere.' },
      {
        title: 'Authentication & roles',
        description: 'Secure sign-in with role-based access, so customers and staff only see what they should.' },
      {
        title: 'Admin dashboard',
        description: 'A control panel for managing the data your business runs on.' },
      {
        title: 'Reporting & dashboards',
        description: 'Charts and summaries that show the numbers you actually make decisions on.' },
      {
        title: 'Third-party integrations',
        description: 'Connections to payment gateways, email services, storage, maps or an existing API.' },
      {
        title: 'File handling',
        description: 'Secure upload, storage and retrieval for images, invoices and documents.' },
      {
        title: 'Audit trail & validation',
        description: 'Server-side validation, error handling and activity logs on sensitive actions.' },
    ],
    deliverables: [
      'React front-end application',
      'Node and Express REST API',
      'MongoDB database design and setup',
      'Authentication and role-based access',
      'Admin dashboard',
      'Third-party integrations as agreed',
      'API and deployment documentation',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT / session auth', 'Tailwind CSS'],
    timeline: 'Scoped per project after a requirements discussion — typically 3–8 weeks.',
    process: [
      { step: 1, title: 'Requirements', description: 'We map the real workflow, including who does what and what happens when.' },
      { step: 2, title: 'Data model & wireframes', description: 'We design the database schema and the screens before building anything.' },
      { step: 3, title: 'Build the API', description: 'Backend endpoints, authentication and validation are implemented and tested.' },
      { step: 4, title: 'Build the interface', description: 'We develop the React screens against the tested API.' },
      { step: 5, title: 'Test & deploy', description: 'End-to-end testing across the whole flow, then deployment and handover.' },
    ],
    faqs: [
      {
        q: 'How is a web application priced?',
        a: 'By scope, not by template. We quote after the requirements discussion, based on the screens, the roles involved and any integrations. You get a fixed price before work starts.',
      },
      {
        q: 'Will it work on mobile?',
        a: 'Yes. Applications are built responsively so staff can use them on a phone, which matters when the work happens away from a desk.',
      },
      {
        q: 'Do I own the code and the database?',
        a: 'Yes. The source code and database are handed over to you, hosted wherever you choose. There is no lock-in.',
      },
      {
        q: 'Can it integrate with what I already use?',
        a: 'Usually yes. We integrate with payment gateways, email providers, storage and common business APIs through their documented interfaces.',
      },
      {
        q: 'What about ongoing changes?',
        a: 'Applications evolve. After launch we can agree a support arrangement, or you can extend the codebase yourself — it is yours, and it is documented.',
      },
    ],
  },
]

/** Lookup helper used by the router and detail pages. */
export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug) ?? null
}

/** Services surfaced on the homepage grid — all nine, in catalogue order. */
export const featuredServices = services.filter((service) => service.featured)
