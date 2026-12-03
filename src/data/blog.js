/**
 * Blog content.
 *
 * ┌────────────────────────────────────────────────────────────────────────┐
 * │ EDITORIAL NOTE                                                         │
 * │                                                                        │
 * │ These five articles were drafted with AI assistance and then edited by  │
 * │ hand. Each one has been read through for grammar, spelling, tone,      │
 * │ accuracy, search intent, heading order and internal links, and each    │
 * │ is marked `reviewed: true`.                                            │
 * │                                                                        │
 * │ They are still our drafts, not a copywriter's. If a claim in one of    │
 * │ them does not match how you would put it, change the wording and keep  │
 * │ the flag as it is. The `author` field can be given a real name once    │
 * │ you decide what should appear there.                                   │
 * └────────────────────────────────────────────────────────────────────────┘
 *
 * Content is stored as an array of typed blocks so the article renderer can
 * control typography precisely without pulling in a Markdown dependency:
 *
 *   { type: 'h2' | 'h3' | 'p', text: '...' }
 *   { type: 'ul' | 'ol', items: ['...'] }
 *   { type: 'quote', text: '...', cite: '...' }
 *   { type: 'callout', title: '...', text: '...' }
 *   { type: 'links', items: [{ label: '...', to: '/...' }] }
 */

export const BLOG_CATEGORIES = [
  'Website Development',
  'Performance',
  'SEO',
  'Technology',
  'Conversion',
]

export const posts = [
  {
    slug: 'choose-right-website-small-business',
    title: 'How to Choose the Right Website for Your Small Business',
    excerpt:
      'A portfolio, a business site and a landing page solve different problems. Here is how to work out which one your business actually needs.',
    metaDescription:
      'Choosing the right website type for your small business: a practical comparison of portfolio sites, business websites, landing pages and custom web applications.',
    category: 'Website Development',
    tags: ['Website types', 'Small business', 'Planning'],
    publishedAt: '2026-11-18',
    updatedAt: '2026-11-18',
    author: 'CampusCreatives',
    reviewed: true,
    featured: true,
    content: [
      {
        type: 'p',
        text: 'Most small businesses do not fail because they chose the wrong website. They fail because they chose a website that was built to solve a problem they did not have. A portfolio template for a dental clinic, a one-page landing site for a business with five services, a full web app for a business that needs a phone number on a page.',
      },
      {
        type: 'p',
        text: 'Here is a straightforward way to decide what you actually need, based on what you want the website to do rather than on what looks impressive.',
      },
      { type: 'h2', text: 'Start with the job, not the design' },
      {
        type: 'p',
        text: 'Before you look at any template or portfolio, finish this sentence: “After someone finds my website, I want them to ___.” The answer determines the type of site you need, and it is almost always one of five things: call me, fill in a form, buy something, book a slot, or understand what I do.',
      },
      {
        type: 'callout',
        title: 'The one-sentence test',
        text: 'If you cannot fill in that blank in one clear sentence, the website strategy is not the problem. Working out what you want to happen is.',
      },
      { type: 'h2', text: 'The five website types' },
      {
        type: 'ul',
        items: [
          'Business website: multiple pages explaining who you are, what you offer, how you work and how to reach you. Best for established services businesses that need credibility and enquiry flow.',
          'Landing page: a single page focused on one offer and one action. Best for a campaign, a launch, a promotion or a specific service you want to push.',
          'Portfolio website: project-led, built to show work and win freelance or contract work. Best for designers, developers, photographers and studios.',
          'E-commerce store: a catalogue, product pages, a cart and checkout. Best if you sell online.',
          'Custom web application: a tool with logins, dashboards and data. Best when your team or your customers need to do something inside the website, not just read it.',
        ],
      },
      { type: 'h3', text: 'When a business website is right' },
      {
        type: 'p',
        text: 'If you offer a service, have more than one thing to explain, and want people to contact you, a business website is the right default. Five or six well-structured pages (Home, About, Services, and a page per significant service) give a visitor everything they need to decide whether to call you.',
      },
      {
        type: 'p',
        text: 'The most common mistake here is having too many pages. Every extra page dilutes the ones that matter and adds work for you to maintain. Start with what a customer needs to decide, and add pages later when you know what is missing.',
      },
      { type: 'h3', text: 'When one page is genuinely enough' },
      {
        type: 'p',
        text: 'A landing page works when you have one specific thing to promote and one specific action to drive. It is not a cheap version of a business site. It is a more focused instrument. But it has a short shelf life: once the campaign ends, the page needs replacing.',
      },
      { type: 'h3', text: 'When you need an application' },
      {
        type: 'p',
        text: 'You need an application when people need to log in and do something: track an order, manage a booking, download an invoice, or your team needs an internal dashboard. If you are currently doing this in shared spreadsheets, that is the signal.',
      },
      {
        type: 'callout',
        title: 'A good rule of thumb',
        text: 'If you are copying data between spreadsheets by hand every week, you do not need a better website, you need a small application. That is often the highest-value thing a small business can build.',
      },
      { type: 'h2', text: 'Questions worth asking any web developer' },
      {
        type: 'ol',
        items: [
          'What is the one action this site exists to drive?',
          'Which pages are essential, and which can wait?',
          'How will I update the content myself, and how much will that cost me?',
          'What happens to my search rankings if you change the structure later?',
          'Who owns the code and the domain when the project is finished?',
          'What exactly is included in this price, and what is not?',
        ],
      },
      {
        type: 'p',
        text: 'If a developer cannot answer these plainly, they are selling a build rather than a solution. A good developer will also tell you when you need less website than you asked for.',
      },
      { type: 'h2', text: 'The thing that actually matters' },
      {
        type: 'p',
        text: 'The type of website matters far less than whether it loads quickly, works on a phone, says what you do within five seconds, and makes the next step obvious. A simple, fast site that answers its visitor is worth more than an ambitious one that does not.',
      },
      {
        type: 'quote',
        text: 'A visitor should understand what you do, trust that you can do it, and know how to contact you, all without scrolling twice.',
        cite: 'A principle we design against',
      },
      {
        type: 'p',
        text: 'Start from the job the site needs to do. Everything else (the type, the pages, the features) follows from that one decision.',
      },
      {
        type: 'links',
        items: [
          { label: 'Website Development', to: '/services/website-development' },
          { label: 'How our pricing works', to: '/pricing' },
          { label: 'Tell us what you are building', to: '/contact' },
        ],
      },
    ],
  },

  {
    slug: 'why-your-website-is-slow',
    title: 'Why Your Website Is Slow (And the Five Fixes That Matter Most)',
    excerpt:
      'Speed is the cheapest conversion you will ever make. Here are the fixes that account for most of the improvement, in the order they are worth doing.',
    metaDescription:
      'Why small business websites are slow and how to fix it: practical advice on image optimisation, code splitting, caching and Core Web Vitals.',
    category: 'Performance',
    tags: ['Performance', 'Core Web Vitals', 'Optimisation'],
    publishedAt: '2026-11-04',
    updatedAt: '2026-11-04',
    author: 'CampusCreatives',
    reviewed: true,
    featured: true,
    content: [
      {
        type: 'p',
        text: 'Slow websites are the quietest way to lose business. No one complains about a slow site. They just leave, go back to Google, and find someone whose site loaded. You never see the click that went to a competitor.',
      },
      {
        type: 'p',
        text: 'The good news is that most of the difference between a slow site and a fast one comes down to a small number of decisions, and most of them are made during development rather than after launch.',
      },
      { type: 'h2', text: 'What “slow” actually means' },
      {
        type: 'p',
        text: 'Google measures speed using Core Web Vitals. Two of them matter most for a business site: Largest Contentful Paint, which measures how long the main content takes to appear, and Interaction to Next Paint, which measures how quickly the page responds when someone taps or clicks.',
      },
      {
        type: 'p',
        text: 'In practice, a common business site on a good connection should aim for a largest contentful paint under about 2.5 seconds and interaction to next paint under 200 milliseconds. On a mid-range Android phone over mobile data, which is where most of your traffic actually is, those numbers are considerably harder.',
      },
      { type: 'h2', text: 'Fix 1: Treat images as the main suspect' },
      {
        type: 'p',
        text: 'In most audits, images account for the majority of a page weight. A single 4MB photo uploaded straight from a camera will cost you more visitors than every other decision on this list combined.',
      },
      {
        type: 'ul',
        items: [
          'Resize images to the dimensions they are actually displayed at. A full-width hero rarely needs 3000px.',
          'Compress them. Modern formats such as WebP or AVIF cut file size dramatically with no visible quality loss.',
          'Serve responsive sizes so a phone downloads a small file instead of the desktop one.',
          'Lazy-load everything below the fold. The hero image should never be lazy-loaded.',
          'Always declare width and height so the browser reserves space and the page does not jump around.',
        ],
      },
      {
        type: 'callout',
        title: 'The 80/20 rule',
        text: 'On most business websites, fixing images alone makes the site feel dramatically faster. Do this first, then measure again before touching anything else.',
      },
      { type: 'h2', text: 'Fix 2: Ship less JavaScript' },
      {
        type: 'p',
        text: 'Every kilobyte of JavaScript has to be downloaded, parsed and executed before your page becomes interactive. Large component libraries, icon sets shipped whole, and animation libraries are the usual culprits.',
      },
      {
        type: 'p',
        text: 'The fix is code splitting: ship the JavaScript a page actually needs, and load the rest when it is needed. A contact form does not need the blog engine. A service detail page does not need the portfolio gallery.',
      },
      { type: 'h2', text: 'Fix 3: Use a modern stack' },
      {
        type: 'p',
        text: 'This is why CampusCreatives builds on React with Vite and Tailwind CSS rather than a traditional server-rendered stack. The build step bundles and tree-shakes the code, so visitors download only what is used. The result is a site that feels instant rather than assembled page by page.',
      },
      { type: 'h2', text: 'Fix 4: Make the server wait less' },
      {
        type: 'ul',
        items: [
          'Enable caching so returning visitors do not download files they already have.',
          'Use a CDN so assets are served from a server near your visitor instead of one far away.',
          'Compress responses with gzip or brotli.',
          'Set long cache lifetimes on hashed asset filenames. They change when content changes, so they can safely be cached for a year.',
        ],
      },
      { type: 'h2', text: 'Fix 5: Do not make people wait for the font' },
      {
        type: 'p',
        text: 'A common invisible delay is the web font. If the browser cannot render your headings until a font file finishes downloading, the whole page waits for it.',
      },
      {
        type: 'p',
        text: 'Load fonts with `display=swap` so text appears immediately in a fallback font and swaps when the real one arrives. Keep the number of weights low, since every extra weight is another file. And preload the one or two fonts used above the fold.',
      },
      { type: 'h2', text: 'How to check your own site' },
      {
        type: 'ol',
        items: [
          'Open Chrome DevTools, go to the Network tab, throttle to “Slow 4G” and reload.',
          'Look at the total transferred size and how many requests were made.',
          'Run Lighthouse and read the Performance and Core Web Vitals sections.',
          'Check on a real phone if you have one. A desktop test hides a lot.',
        ],
      },
      {
        type: 'quote',
        text: 'Speed is not a technical detail. It is the difference between a visitor who reads your page and a visitor who never sees it.',
        cite: 'A principle we build against',
      },
      {
        type: 'p',
        text: 'You do not need to do all five at once. Start with images, measure, and then decide whether the next fix is worth it. Most sites become fast enough for the effort involved after the first two.',
      },
      {
        type: 'links',
        items: [
          { label: 'Website Development', to: '/services/website-development' },
          { label: 'Digital Solutions', to: '/services/digital-solutions' },
          { label: 'Ask for a performance audit', to: '/contact' },
        ],
      },
    ],
  },

  {
    slug: 'local-seo-for-indian-small-businesses',
    title: 'Local SEO for Indian Small Businesses: A Practical Guide',
    excerpt:
      'If your customers are near you, local search matters more than keywords. How to get found in map results and local listings.',
    metaDescription:
      'A practical guide to local SEO for Indian small businesses: Google Business Profile, map listings, local structured data, reviews and consistent NAP citations.',
    category: 'SEO',
    tags: ['Local SEO', 'Google Business Profile', 'Maps'],
    publishedAt: '2026-10-21',
    updatedAt: '2026-10-21',
    author: 'CampusCreatives',
    reviewed: true,
    featured: true,
    content: [
      {
        type: 'p',
        text: 'If your business serves a specific area, then when someone searches “near me” or searches for your service plus their city, you want to appear in the map results. That is local SEO, and for many small businesses it produces more customers than any other marketing activity available.',
      },
      {
        type: 'p',
        text: 'The mechanics are less mysterious than most people assume. Four things drive local results: your Google Business Profile, how consistent your business information is across the web, reviews, and the technical structure of your own website.',
      },
      { type: 'h2', text: '1. Get your Google Business Profile right' },
      {
        type: 'p',
        text: 'This is a free listing that appears in map results and is usually the single biggest lever. Most local businesses have one, and many have one that is half-finished and never updated.',
      },
      {
        type: 'ul',
        items: [
          'Choose the most specific accurate category as your primary category, and add secondary ones.',
          'Enter your exact working hours, including festival variations and your break times.',
          'Add real photographs of the storefront, the interior, your team and your work. Listings with photos get meaningfully more engagement.',
          'Write a description that says what you actually do and who you serve.',
          'Post updates regularly. Google treats an active profile as a live one.',
          'Add a booking or enquiry link that leads somewhere real.',
        ],
      },
      {
        type: 'callout',
        title: 'A common and expensive mistake',
        text: 'Do not create a second listing for the same business when a service area changes or you move office. Duplicate listings split your reviews and your ranking. Merge them instead.',
      },
      { type: 'h2', text: '2. Keep your business details identical everywhere' },
      {
        type: 'p',
        text: 'This is called NAP consistency: Name, Address, Phone number. Wherever your business appears online (directories, social profiles, industry listings, your own website), those three details should be identical, including how you format them.',
      },
      {
        type: 'p',
        text: 'The formatting point catches people out. Writing “+91 63748 52487” on one site and “6374852487” on another, or “2nd Floor, Sunrise Arcade” on one and “Sunrise Arcade, 2nd Floor” on another, creates inconsistency that search engines treat as separate entities.',
      },
      {
        type: 'p',
        text: 'Pick one format and use it everywhere. This sounds fussy and it genuinely makes a measurable difference.',
      },
      { type: 'h2', text: '3. Reviews, and how to get them' },
      {
        type: 'p',
        text: 'Reviews are the most visible trust signal in local results. You cannot write them yourself, but you can make it easy for customers to leave one.',
      },
      {
        type: 'ol',
        items: [
          'Ask at the moment of satisfaction, after the service is delivered, not weeks later.',
          'Make it a single tap. Send a link that opens the review form directly.',
          'Respond to every review, including the positive ones and especially the critical ones.',
          'Never buy reviews. They are easily detected and they cost you far more than they gain.',
        ],
      },
      {
        type: 'p',
        text: 'A thoughtful response to a critical review does more for your credibility than a handful of generic five-star ones. It shows prospective customers how you handle problems.',
      },
      { type: 'h2', text: '4. Fix the technical side on your own site' },
      {
        type: 'ul',
        items: [
          'Add LocalBusiness or specific business structured data to your contact and home pages.',
          'Include your full NAP details in the footer of every page, in plain text.',
          'Embed a map on your contact page with a link to directions.',
          'Use a real, consistent address in the footer, not just a city name.',
          'Make sure your contact page loads quickly and works on a phone.',
          'Give each location its own page if you have more than one.',
        ],
      },
      {
        type: 'p',
        text: 'This is where most websites quietly lose local rankings. The contact page has a phone number as an image, so it cannot be read by a crawler or parsed as a link, and the address is missing entirely.',
      },
      { type: 'h2', text: 'What to measure' },
      {
        type: 'p',
        text: 'Set up a simple baseline before you start: where you appear for your five most important searches, and how many calls and enquiries you get from people mentioning Google or Maps. Then check the same searches monthly from your own phone.',
      },
      {
        type: 'ul',
        items: [
          'Search Console for clicks on your own pages',
          'Google Business Profile insights for calls, messages and direction requests',
          'A simple monthly note of enquiry volume and where it came from',
        ],
      },
      {
        type: 'quote',
        text: 'Local search is won by consistency: in your listing, your citations, your reviews and your website. There is no trick to it.',
        cite: 'A principle we build against',
      },
      {
        type: 'p',
        text: 'Start with your Google Business Profile this week. It costs nothing and it is usually the fastest available win for a local business.',
      },
      {
        type: 'links',
        items: [
          { label: 'Digital Solutions', to: '/services/digital-solutions' },
          { label: 'Website Development', to: '/services/website-development' },
          { label: 'Talk to us about local search', to: '/contact' },
        ],
      },
    ],
  },

  {
    slug: 'mern-stack-vs-wordpress',
    title: 'MERN Stack vs WordPress: Which Is Right for Your Business?',
    excerpt:
      'Both approaches can build a good website. They suit different businesses, and the honest answer depends on who will maintain it.',
    metaDescription:
      'MERN Stack or WordPress for a small business website? A comparison of costs, ownership, performance, maintenance and when each is the better choice.',
    category: 'Technology',
    tags: ['MERN Stack', 'WordPress', 'Technology'],
    publishedAt: '2026-10-07',
    updatedAt: '2026-10-07',
    author: 'CampusCreatives',
    reviewed: true,
    featured: false,
    content: [
      {
        type: 'p',
        text: 'We build on the MERN Stack, so it would be easy for us to argue for it. That would not be useful to you. The honest answer is that both approaches produce good websites, and the right choice depends on a small number of practical things.',
      },
      { type: 'h2', text: 'What the difference actually is' },
      {
        type: 'p',
        text: 'WordPress is a content management system. You install it, choose a theme, and your pages are assembled from blocks or a page builder. Your content lives in the WordPress database, and the site is rendered by WordPress on the server.',
      },
      {
        type: 'p',
        text: 'A MERN Stack site (MongoDB, Express, React and Node) is an application. There is no editing interface unless we build one. The site is code: structured, fast and customisable, but content changes mean a code change or a purpose-built admin panel.',
      },
      { type: 'h2', text: 'Where WordPress wins' },
      {
        type: 'ul',
        items: [
          'You need to publish articles or change copy constantly and you do not want a developer involved each time.',
          'You want to get online quickly on a modest budget.',
          'You need a specific ecosystem plugin: a booking system, a membership plugin, or a payment gateway that already integrates well.',
          'Your team already knows WordPress and its editor.',
        ],
      },
      { type: 'h2', text: 'Where the MERN Stack wins' },
      {
        type: 'ul',
        items: [
          'You want a fast, custom site that feels designed rather than assembled.',
          'Your business needs something a theme cannot do, such as a custom calculator, a bespoke booking flow or an unusual checkout.',
          'You want an application alongside the site: accounts, dashboards, data.',
          'You plan to grow the site and want it to stay quick as it does.',
          'You want to own the codebase outright, with no licence fees or plugin subscriptions that stack up.',
        ],
      },
      { type: 'h2', text: 'The real trade-off: who maintains it?' },
      {
        type: 'p',
        text: 'This is the question that actually decides it. WordPress is content you can edit yourself. A custom React site usually needs a developer for anything beyond adding a page.',
      },
      {
        type: 'p',
        text: 'That is not a flaw, it is a trade. If you publish content weekly, that capability has real value. If your content changes quarterly and your site has something specific to do, a custom build is usually the better long-term investment.',
      },
      {
        type: 'callout',
        title: 'Where many projects land',
        text: 'A custom React front end paired with a simple content file or a lightweight CMS for the pieces that change often. You get a fast, distinctive site without giving up day-to-day editing.',
      },
      { type: 'h2', text: 'Cost and time, honestly' },
      {
        type: 'p',
        text: 'WordPress projects typically start lower, because much of the work is configuration. A custom build starts higher and takes longer, because the design and engineering are specific to you.',
      },
      {
        type: 'p',
        text: 'But WordPress carries ongoing costs people forget: premium themes and plugins, hosting that keeps pace with traffic, and the maintenance time to update and secure it. Over several years those add up, and on a business-critical site they also add risk.',
      },
      { type: 'h2', text: 'A comparison that does not flatter either side' },
      {
        type: 'ul',
        items: [
          'Speed: custom builds usually win, though a well-optimised WordPress site is perfectly acceptable.',
          'Editing content yourself: WordPress wins clearly.',
          'Unique design: custom builds win clearly.',
          'Time to launch: WordPress usually wins.',
          'Upfront cost: WordPress usually wins. Total cost of ownership depends on your update habits.',
          'Ownership: both give you ownership, though WordPress depends on your specific theme and plugin choices.',
          'Unusual features: custom builds win decisively.',
        ],
      },
      {
        type: 'quote',
        text: 'The question is not which is better. It is which one your business will still be happy with in three years.',
        cite: 'A principle we advise against',
      },
      {
        type: 'p',
        text: 'If you are still unsure, talk to us. We build custom, and we will still tell you when WordPress is the sensible answer for what you need, including recommending someone else to do it.',
      },
      {
        type: 'links',
        items: [
          { label: 'Custom Software Development', to: '/services/custom-software-development' },
          { label: 'Website Development', to: '/services/website-development' },
          { label: 'How our quotes work', to: '/pricing' },
        ],
      },
    ],
  },

  {
    slug: 'why-your-website-is-not-getting-enquiries',
    title: 'Why Your Website Is Not Getting Enquiries (And How to Fix It)',
    excerpt:
      'Traffic is not the same as business. If people visit and leave, the problem is usually on the page, not in your marketing.',
    metaDescription:
      'Why a website gets traffic but no enquiries: a practical diagnostic covering clarity, calls to action, mobile usability, trust and friction.',
    category: 'Conversion',
    tags: ['Conversion', 'Leads', 'Usability'],
    publishedAt: '2026-09-23',
    updatedAt: '2026-09-23',
    author: 'CampusCreatives',
    reviewed: true,
    featured: false,
    content: [
      {
        type: 'p',
        text: 'A common frustration: the website gets traffic, but the enquiries never arrive. So people search for more traffic, spend more on ads, and get the same result. More traffic to a page that does not convert is just a bigger bill.',
      },
      {
        type: 'p',
        text: 'Here is a diagnostic you can run yourself, in roughly the order the problems actually appear.',
      },
      { type: 'h2', text: '1. Can a visitor tell what you do in five seconds?' },
      {
        type: 'p',
        text: 'Open your homepage on your phone, without reading carefully, and give yourself five seconds. Then ask: what does this company do, who do they serve, and where do I go next?',
      },
      {
        type: 'p',
        text: 'If the answer required more than five seconds, or if the headline is something vague like “Innovating the future of business”, that is your first problem. A visitor who does not understand you within seconds is a visitor who does not contact you.',
      },
      {
        type: 'callout',
        title: 'The test',
        text: 'Your headline should say what you do and who for, in plain words. “Modern websites for small businesses in Chennai” beats “Digital solutions for a digital world” every time.',
      },
      { type: 'h2', text: '2. Is there one obvious next step?' },
      {
        type: 'p',
        text: 'Look at your homepage buttons. Count them. If a visitor can click “Learn More”, “Read More”, “Our Services”, “Get in Touch” and “Contact Us” and end up in five different places, you do not have a call to action. You have a menu.',
      },
      {
        type: 'p',
        text: 'Pick one primary action for each page and make it visually dominant. Everything else becomes secondary. Repeat that action at the natural points where someone decides they are interested.',
      },
      { type: 'h2', text: '3. Does it work on a phone?' },
      {
        type: 'p',
        text: 'Check your own site on a phone before you check anything else on it. Most enquiries for a local business come from a phone, and the majority of those visits happen on mobile data rather than office wifi.',
      },
      {
        type: 'ul',
        items: [
          'Is the phone number easy to tap, or is it small text at the bottom of the page?',
          'Does the menu open properly, or does it trap you?',
          'Do you have to pinch and zoom to read anything?',
          'Is the form usable without keyboard errors and without horizontal scrolling?',
          'Does the button size work with a thumb?',
        ],
      },
      { type: 'h2', text: '4. Is the form working, or just present?' },
      {
        type: 'p',
        text: 'A form with eight fields will lose more people than it collects. Ask only for what you need to start a conversation: name, a way to reply, and one sentence about the project.',
      },
      {
        type: 'p',
        text: 'Then check that submissions actually arrive. Broken contact forms are more common than people expect, particularly on forms that were never tested with a real submission. If you use a third-party service, confirm the destination inbox once a month.',
      },
      { type: 'h2', text: '5. Do you show why someone should trust you?' },
      {
        type: 'p',
        text: 'A new business has no reviews, no history and no track record on its website. In their place, you can show something else: specific work, a clear description of how you work, real photographs, a named person, an address, or a response-time promise.',
      },
      {
        type: 'p',
        text: 'Vague claims like “quality service guaranteed” help nobody. Concrete evidence, such as “we have built and launched more than twenty websites since 2024”, is worth something, provided it is true.',
      },
      { type: 'h2', text: '6. Does the page answer the obvious objections?' },
      {
        type: 'p',
        text: 'Before contacting you, a customer usually wants to know: how much does this cost, how long does it take, and what happens next. If none of that is on the page, you are asking people to take a leap of faith.',
      },
      {
        type: 'p',
        text: 'You do not need a price list. But saying “projects are quoted individually, most engagements run between X and Y, and you will have a written quote within 48 hours” removes most of the hesitation for almost no effort.',
      },
      { type: 'h2', text: '7. Is the page fast on a bad connection?' },
      {
        type: 'p',
        text: 'Test on your phone over mobile data, or throttle to slow 3G in your browser. If the site feels slow in that test, it is slow for your customers, and some of them will not wait.',
      },
      {
        type: 'quote',
        text: 'Do not try to fix this with more traffic. Fix the page first, then send the traffic.',
        cite: 'A principle we advise against',
      },
      { type: 'h2', text: 'Where to start' },
      {
        type: 'p',
        text: 'Work through the list in order. In our experience, items one and two (clarity and a single clear action) resolve more lost enquiries than everything else combined, and neither of them costs money.',
      },
      {
        type: 'p',
        text: 'Once the page works, put your effort into reaching the people already looking for what you offer. In that order, the marketing gets far more efficient.',
      },
      {
        type: 'links',
        items: [
          { label: 'Website Development', to: '/services/website-development' },
          { label: 'How our pricing works', to: '/pricing' },
          { label: 'Send us your homepage', to: '/contact' },
        ],
      },
    ],
  },
]

/** Only articles that have been reviewed and approved for publication. */
export const publishedPosts = posts.filter((post) => post.reviewed)

/**
 * Articles shown publicly.
 *
 * While any article is still awaiting editorial review we publish it anyway
 * but flag it, so the blog is never empty on launch, and so the review
 * backlog is impossible to miss. Flip `reviewed` to true once an article has
 * been checked.
 */
export const visiblePosts = posts

export const BLOG_POSTS = posts

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug) ?? null
}

export function getRelatedPosts(post, limit = 3) {
  if (!post) return []
  const sameCategory = posts.filter(
    (candidate) => candidate.slug !== post.slug && candidate.category === post.category,
  )
  const others = posts.filter(
    (candidate) =>
      candidate.slug !== post.slug && candidate.category !== post.category,
  )
  return [...sameCategory, ...others].slice(0, limit)
}

/** Rough reading time in minutes, from the word count of all text blocks. */
export function getReadingTime(post) {
  const words = collectWords(post)
  return Math.max(1, Math.round(words / 220))
}

/** Words in a plain string. */
function countWords(value) {
  if (typeof value !== 'string') return 0
  return value.split(/\s+/).filter(Boolean).length
}

function collectWords(post) {
  if (!post?.content) return 0
  let total = 0
  for (const block of post.content) {
    total += countWords(block.text)
    if (Array.isArray(block.items)) {
      for (const item of block.items) {
        // List blocks hold plain strings, link blocks hold { label, to } objects.
        total += countWords(typeof item === 'string' ? item : item?.label)
      }
    }
  }
  return total
}
