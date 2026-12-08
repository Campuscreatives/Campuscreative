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
 * Copy rule: describe only what is genuinely delivered. No feature is listed
 * here that CampusCreatives does not actually build.
 */

/** The service areas, each with the work that sits under it. */
export const serviceCategories = [
  {
    key: 'Website Development',
    label: 'Website Development',
    summary:
      'Websites that explain what you do and give people a reason to get in touch.',
    items: [
      'Business websites',
      'Portfolio websites',
      'Landing pages',
      'Restaurant websites',
      'Website redesign',
      'E-commerce websites',
    ],
  },
  {
    key: 'E-commerce',
    label: 'E-commerce Development',
    summary:
      'Online stores with a clear catalogue and a checkout that works on a phone.',
    items: [
      'Product catalogues',
      'Cart and checkout',
      'Payment gateway setup',
      'Order and stock management',
      'Customer accounts',
    ],
  },
  {
    key: 'MERN Stack Development',
    label: 'MERN Stack Development',
    summary:
      'One language from the database to the screen, handed over with the source code.',
    items: [
      'MongoDB data modelling',
      'Express APIs',
      'React interfaces',
      'Node.js services',
      'Authentication and roles',
      'CI and deployment pipelines',
    ],
  },
  {
    key: 'CRM',
    label: 'CRM Development',
    summary:
      'A place to keep every customer, lead and follow-up, so nothing slips through.',
    items: [
      'Custom CRM development',
      'Lead management',
      'Customer records',
      'Sales pipeline',
      'Follow-up reminders',
      'Reporting and dashboards',
    ],
  },
  {
    key: 'HRM',
    label: 'HRM Development',
    summary:
      'Employee records, attendance and leave, so HR stops rebuilding them by hand.',
    items: [
      'Employee management',
      'Attendance management',
      'Leave management',
      'Payroll management, where supported',
      'Performance tracking',
      'HR dashboards and reports',
    ],
  },
  {
    key: 'UI/UX Design',
    label: 'UI/UX Design',
    summary:
      'Screens that work before they look good, and look good once they work.',
    items: [
      'Website UI design',
      'Dashboard design',
      'Responsive interfaces',
      'User experience optimisation',
      'Wireframes and prototypes',
      'Design systems',
    ],
  },
  {
    key: 'Custom Software',
    label: 'Custom Software Development',
    summary:
      'Software built around how your business works, rather than a tool bent to fit.',
    items: [
      'Custom web applications',
      'Business automation',
      'Workflow management',
      'API integrations',
      'Database-driven applications',
    ],
  },
  {
    key: 'AI Integration and Automation',
    label: 'AI Integration and Automation',
    summary:
      'The repetitive work off your team, and a language model on the parts that need one.',
    items: [
      'Workflow automation',
      'Language model integration',
      'Document processing',
      'Automatic reporting',
      'Human approval steps',
      'System integrations',
    ],
  },
  {
    key: 'Digital Branding',
    label: 'Digital Branding',
    summary:
      'The set of decisions that make your work recognisable everywhere it appears.',
    items: [
      'Brand identity',
      'Logo design',
      'Social media creatives',
      'Digital marketing assets',
      'Brand guidelines',
      'Social media templates',
    ],
  },
  {
    key: 'Digital Solutions',
    label: 'Digital Solutions',
    summary:
      'Getting found by search, staying registered, and keeping the site healthy.',
    items: [
      'SEO optimisation',
      'Performance work',
      'Analytics setup',
      'Domain registration assistance',
      'Hosting setup',
      'Website maintenance',
    ],
  },
  {
    key: 'SEO & Search Visibility',
    label: 'SEO & Search Visibility',
    summary:
      'Getting found by the right people, in search and in AI.',
    items: [
      'On-Page SEO',
      'Technical SEO',
      'Keyword research',
      'Content SEO',
      'Local SEO',
      'AEO',
      'GEO',
    ],
  },
]

const SERVICE_LIST = [
  {
    slug: 'website-development',
    title: 'Website Development',
    shortTitle: 'Websites',
    icon: 'Globe',
    category: 'Website Development',
    featured: true,
    tagline:
      'A website that explains what you do and gives people a reason to get in touch.',
    metaDescription:
      'Business website development from CampusCreatives in Coimbatore. Responsive, fast and SEO friendly websites for businesses worldwide, including portfolio sites, landing pages, restaurant websites and redesigns.',
    overview: [
      'Most people judge a business by its website long before they meet anyone. So the site has to be right: fast, clear, and easy to trust.',
      'We build around the questions your customers actually ask. What do you do, who do you do it for, what does it cost, and how do I get hold of you. Every section on the page answers one of those. Nothing gets added just to fill space.',
      'You end up with a site you can send people to, put in a proposal, and attach to an email. It is built on the MERN Stack, so it loads quickly, stays secure, and is straightforward to change later.',
    ],
    problems: [
      {
        title: 'Your business looks smaller than it is',
        description:
          'An old or missing website quietly undersells work you have already done. People assume you are less established than you are.',
      },
      {
        title: 'Enquiries get lost',
        description:
          'When the only way to contact you is an email address at the bottom of the page, most visitors leave without getting in touch.',
      },
      {
        title: 'It does not work on a phone',
        description:
          'A lot of traffic comes from phones. A site that scrolls sideways or has tiny buttons loses those visitors straight away.',
      },
      {
        title: 'Nobody finds you on Google',
        description:
          'Without the right structure, titles and metadata, your pages stay invisible for the searches that bring work.',
      },
      {
        title: 'You cannot change anything',
        description:
          'If every small update needs a developer, the site stays frozen on the day it launched while the business moves on.',
      },
    ],
    features: [
      {
        title: 'Works on every screen',
        description:
          'Designed and tested from 320px up to 1920px, so it reads properly on a phone and on a large screen.',
      },
      {
        title: 'Pages that earn their place',
        description:
          'Home, About, Services, Contact and anything else your business genuinely needs.',
      },
      {
        title: 'Clear buttons to press',
        description:
          'Consistent, visible calls to action that take people to the next step.',
      },
      {
        title: 'A form that actually works',
        description:
          'Validated forms with spam protection, delivered to your inbox.',
      },
      {
        title: 'Search friendly from day one',
        description:
          'Semantic markup, unique metadata, canonical URLs and a sitemap built in.',
      },
      {
        title: 'Fast on mobile data',
        description:
          'Optimised images, lazy loading and split code so pages load quickly on a phone.',
      },
      {
        title: 'Analytics ready',
        description:
          'Google Analytics 4 connected once you give us your measurement ID.',
      },
      {
        title: 'You get the keys',
        description:
          'A walkthrough and documentation for the parts you will look after yourself.',
      },
    ],
    customisation: [
      {
        title: 'Designed around your brand',
        description:
          'Layout, colour, type and imagery built from scratch for your business, not a template with your logo dropped in.',
      },
      {
        title: 'The structure you need',
        description:
          'Pages arranged around what you sell and who buys it, whether that is six pages or thirty.',
      },
      {
        title: 'Motion and detail',
        description:
          'Scroll reveals, transitions and hover states, kept subtle and respectful of reduced motion settings.',
      },
      {
        title: 'Written for your market',
        description:
          'Copy written for your customers, with more than one language where you need it.',
      },
      {
        title: 'Easy to update',
        description:
          'A simple editing screen, or a tidy content file, so your team can change things without a developer.',
      },
      {
        title: 'Connected to your process',
        description:
          'Enquiries routed to email and WhatsApp, booking, payments, maps, or whatever your business runs on.',
      },
    ],
    deliverables: [
      'Multi-page responsive website',
      'Mobile menu with full keyboard and screen reader support',
      'Validated enquiry form',
      'SEO metadata and structured data',
      'sitemap.xml and robots.txt',
      'Deployment on your hosting or Vercel',
      'Handover documentation',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Node.js', 'Express', 'MongoDB'],
    timeline:
      'Usually one to three weeks, depending on how many pages you need and how quickly content arrives.',
    process: [
      {
        step: 1,
        title: 'Talk about your business',
        description:
          'What you sell, who buys it, and what you want the website to actually achieve.',
      },
      {
        step: 2,
        title: 'Plan and design',
        description:
          'We agree the pages, write the content outline and settle the look before writing code.',
      },
      {
        step: 3,
        title: 'Build',
        description:
          'We develop it in React, keeping the components clean so it is easy to extend.',
      },
      {
        step: 4,
        title: 'Test it properly',
        description:
          'Checks across screen sizes, browsers, forms, accessibility and speed before it goes live.',
      },
      {
        step: 5,
        title: 'Launch and support',
        description:
          'We deploy, check the live site and stay available for anything that needs fixing.',
      },
    ],
    faqs: [
      {
        q: 'How long does a business website take?',
        a: 'Most take one to three weeks. The biggest variable is how many pages you need and how quickly you can send over copy, logos and images. We agree a timeline before we start.',
      },
      {
        q: 'Can I update the content myself?',
        a: 'If the content is straightforward, yes. We set up an easy editing arrangement and walk you through it at handover. If it is more complicated, we can keep handling updates for you.',
      },
      {
        q: 'Do you write the copy?',
        a: 'We can write or rewrite it as part of the project. If you would rather write it yourself, we will send you a clear outline of what belongs on each page so nothing gets missed.',
      },
      {
        q: 'Can you work with our existing logo and colours?',
        a: 'Yes. We build the design around your existing brand files, so the site looks like it belongs to your business rather than to us.',
      },
      {
        q: 'Do you host the website?',
        a: 'We can set up the domain and hosting for you, or deploy to a platform you already use. Either way the account is in your name.',
      },
      {
        q: 'Do you work with clients outside India?',
        a: 'Yes. We work remotely with clients across India and internationally, and we aim to work in your timezone. Contracts, invoices and communication all run remotely.',
      },
    ],
  },

  {
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    shortTitle: 'E-commerce',
    icon: 'ShoppingBag',
    category: 'E-commerce',
    featured: true,
    tagline:
      'An online store with a clear catalogue and a checkout that works on a phone.',
    metaDescription:
      'E-commerce website development from CampusCreatives. Product catalogues, cart and checkout, payment gateway setup, order management and customer accounts, for businesses worldwide.',
    overview: [
      'An online store has one job: get a customer from a product page to a paid order without anything getting in the way.',
      'So we keep the catalogue clear, the product pages honest, and the checkout short. We ask for no more information than we need to ship the order.',
      'Products, stock and orders are handled in a proper backend, not hard-coded into the pages. That means you can run the shop day to day, not just launch it.',
    ],
    problems: [
      {
        title: 'People give up at the cart',
        description:
          'Confusing buttons, extra costs that appear at the last step, and unclear totals all cause people to leave before paying.',
      },
      {
        title: 'Product pages do not sell',
        description:
          'Thin descriptions, missing photos and no obvious next step leave visitors with nothing to do.',
      },
      {
        title: 'Stock and orders are a headache',
        description:
          'Changing products means editing code, which brings mistakes, delays and the risk of selling something you have run out of.',
      },
      {
        title: 'It feels slow on a phone',
        description:
          'Big product photos and a heavy site are the two most common reasons people drop out on mobile.',
      },
      {
        title: 'You cannot tell what is selling',
        description:
          'Without proper reporting, you are guessing what to restock and what to drop.',
      },
    ],
    features: [
      {
        title: 'A catalogue that scales',
        description:
          'Categories, filters and search, built to stay usable as you add more products.',
      },
      {
        title: 'Product pages that answer questions',
        description:
          'Clear photos, honest descriptions, pricing, stock status and one obvious button to press.',
      },
      {
        title: 'A short checkout',
        description:
          'Totals shown early, and no fields we do not need to send the order.',
      },
      {
        title: 'Order management',
        description:
          'A backend for products, stock levels and orders, so nothing needs a developer.',
      },
      {
        title: 'Customer accounts',
        description:
          'Saved details, order history and a quicker repeat purchase.',
      },
      {
        title: 'Payment gateway setup',
        description:
          'Razorpay, Stripe or another gateway you already have, wired into the order flow.',
      },
      {
        title: 'Built for phones first',
        description:
          'Designed mobile first, because that is where most of your customers will buy.',
      },
      {
        title: 'Sales reporting',
        description:
          'Revenue, best sellers, stock levels and order status on one screen.',
      },
    ],
    customisation: [
      {
        title: 'Your product model',
        description:
          'Simple products, sizes and colours, bundles or tiered pricing, modelled on how you sell.',
      },
      {
        title: 'Checkout for your market',
        description:
          'Payment methods, currencies, tax and shipping rules set up for the places you sell to.',
      },
      {
        title: 'Digital products',
        description:
          'Licences, downloads and delivery, if you sell files rather than physical goods.',
      },
      {
        title: 'Trade and B2B pricing',
        description:
          'Tiered prices, customer-specific pricing and order minimums for business buyers.',
      },
      {
        title: 'Offers and promotions',
        description:
          'Discount codes, bundles, minimum spend rules and campaign pages.',
      },
      {
        title: 'Connected fulfilment',
        description:
          'Order alerts by email and WhatsApp, and stock synced with your other systems.',
      },
    ],
    deliverables: [
      'Storefront with catalogue and categories',
      'Product listing and detail pages',
      'Cart and checkout',
      'Order management backend',
      'Customer accounts',
      'Payment gateway integration',
      'Sales and stock dashboards',
      'Admin documentation',
    ],
    tech: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Tailwind CSS',
      'Razorpay / Stripe',
    ],
    timeline:
      'Usually three to five weeks, depending on how many products you have and which payment provider you use.',
    process: [
      {
        step: 1,
        title: 'Agree the catalogue',
        description:
          'Products, variants, shipping rules and how payment will work, decided up front.',
      },
      {
        step: 2,
        title: 'Design the store',
        description:
          'The storefront, product pages and checkout are designed before we build them.',
      },
      {
        step: 3,
        title: 'Build it',
        description:
          'A React front end with a Node and MongoDB backend handling the catalogue, cart and orders.',
      },
      {
        step: 4,
        title: 'Test the whole purchase',
        description:
          'We go through a full order on real devices and check the payment end to end.',
      },
      {
        step: 5,
        title: 'Launch and show you',
        description:
          'We deploy, check the live store and show you how to manage products and orders.',
      },
    ],
    faqs: [
      {
        q: 'Which payment gateway do you support?',
        a: 'Razorpay and Stripe are the usual choices for Indian businesses, and we can work with others if you already have a merchant account. We will tell you which fits your situation best.',
      },
      {
        q: 'Can I add or edit products after launch?',
        a: 'Yes. Products are managed through an admin screen, so changing a price or adding stock does not need a code change.',
      },
      {
        q: 'Will it cope with more products?',
        a: 'Yes. The catalogue is built around categories and filtering, so it stays usable as you grow. We can add search, caching and more as you need them.',
      },
      {
        q: 'Can I sell in other currencies?',
        a: 'Yes, as long as your payment gateway supports it. Currency display, pricing and checkout are set up for the markets you sell to.',
      },
      {
        q: 'Can you handle shipping and taxes?',
        a: 'Yes. Shipping tiers, tax rules and order statuses are built to whatever you specify. Gateway fees are separate and set by the gateway.',
      },
    ],
  },

  {
    slug: 'crm-development',
    title: 'Custom CRM Development',
    shortTitle: 'CRM',
    icon: 'Users',
    category: 'CRM',
    featured: true,
    tagline:
      'One place for every customer, lead and follow-up, so nothing slips through.',
    metaDescription:
      'Custom CRM development from CampusCreatives. Lead management, customer records, sales pipeline, follow-up reminders and reporting dashboards, built around how your team actually sells.',
    overview: [
      'Most teams do not have a CRM problem. They have a spreadsheet problem. Leads sit in one file, follow-ups live in someone’s head, and there is no clear view of where anything actually is.',
      'We build a CRM around the way you really work. The stages you sell through, the fields you genuinely track, the follow-ups that actually matter. We do not add features just because a template has them.',
      'The result is a system your team will use, because it removes work rather than adding it. One record per customer, one place for follow-ups, and reporting you can act on.',
    ],
    problems: [
      {
        title: 'Leads live in a spreadsheet',
        description:
          'Enquiries arrive by email, WhatsApp, your website form and the phone, and end up in different places. Some are never followed up at all.',
      },
      {
        title: 'Nobody knows what stage a deal is at',
        description:
          'Without clear stages you cannot tell a fresh enquiry from one about to close, so forecasting turns into guesswork.',
      },
      {
        title: 'Follow-ups depend on memory',
        description:
          'The tasks that decide whether a deal happens sit in people’s heads, so they get skipped in the busiest weeks.',
      },
      {
        title: 'Customer history is scattered',
        description:
          'Every conversation, order and note is somewhere else, so answering a customer means searching around.',
      },
      {
        title: 'Reporting is rebuilt every month',
        description:
          'Someone exports several files and puts the same report together again, with slightly different numbers each time.',
      },
    ],
    features: [
      {
        title: 'Lead capture',
        description:
          'Every enquiry from your website, email or WhatsApp becomes a tracked lead with a source and a status.',
      },
      {
        title: 'Sales pipeline',
        description:
          'Stages that match how you sell, with a clear next action on every record.',
      },
      {
        title: 'Customer records',
        description:
          'The whole history in one place: enquiries, notes, orders, files and conversations.',
      },
      {
        title: 'Follow-up management',
        description:
          'Scheduled tasks and reminders, so nothing depends on someone remembering.',
      },
      {
        title: 'Reporting and dashboards',
        description:
          'Live figures for pipeline value, conversion, source performance and team activity.',
      },
      {
        title: 'Roles and access',
        description:
          'Each person sees what their role allows, so customer data stays appropriately private.',
      },
      {
        title: 'Activity timeline',
        description:
          'A dated record of every touchpoint on a deal, so whoever picks it up next knows the history.',
      },
      {
        title: 'Import and export',
        description:
          'Bring your existing data across, and get it back out in a usable format whenever you need it.',
      },
    ],
    customisation: [
      {
        title: 'Your stages, not ours',
        description:
          'The stages, labels and exit conditions are yours. We do not impose a generic sales method on you.',
      },
      {
        title: 'Your fields',
        description:
          'Every field your team already tracks, including the ones no off the shelf product has.',
      },
      {
        title: 'Rules that run themselves',
        description:
          'Automatic stage changes, task creation, notifications and assignments when a condition is met.',
      },
      {
        title: 'Scoring and prioritising',
        description:
          'Lead scoring or fit rules, so the team knows what to work on first.',
      },
      {
        title: 'Your message templates',
        description:
          'The emails and WhatsApp messages you actually send, inserted when a task is due.',
      },
      {
        title: 'Connected to your other tools',
        description:
          'Your website forms, email, spreadsheets and other systems, linked through the API.',
      },
    ],
    deliverables: [
      'CRM web application with role based access',
      'Lead capture connected to your website',
      'Pipeline, customer and follow-up modules',
      'Reporting dashboards',
      'Data import and export',
      'API and deployment documentation',
    ],
    tech: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT / session authentication',
      'Tailwind CSS',
    ],
    timeline:
      'Scoped per project, usually four to eight weeks depending on which modules you need.',
    process: [
      {
        step: 1,
        title: 'Map how you sell',
        description:
          'We write down the stages, the fields and the follow-ups your team uses today.',
      },
      {
        step: 2,
        title: 'Model the data',
        description:
          'We design the database and the screens, and agree exactly what is in scope.',
      },
      {
        step: 3,
        title: 'Build the core',
        description:
          'Leads, pipeline, customer records and follow-ups are built against the agreed model.',
      },
      {
        step: 4,
        title: 'Reporting and connections',
        description:
          'Dashboards, rules and links to your website and other systems.',
      },
      {
        step: 5,
        title: 'Test and roll out',
        description:
          'We test with your real data, train the team and go live alongside your current process.',
      },
    ],
    faqs: [
      {
        q: 'Why not just buy a ready made CRM?',
        a: 'For a lot of businesses that is the right answer and we will say so. A custom build makes more sense when your process has steps an off the shelf product does not support, or when you want your data to live in a system you control.',
      },
      {
        q: 'Can you bring our existing data across?',
        a: 'Yes. We import from spreadsheets, CSV exports or an older system, and clean the data as part of the work.',
      },
      {
        q: 'Will the team actually use it?',
        a: 'We build around the work your team already does rather than asking them to change how they work. That is usually the difference between a CRM that gets used and one that gets abandoned.',
      },
      {
        q: 'Does it work on a phone?',
        a: 'Yes. CRMs get used away from a desk, so the interface is built to work on a phone throughout.',
      },
      {
        q: 'Who owns the data?',
        a: 'You do. It stays in your database, on your hosting. There is no per user licence and no vendor holding it hostage.',
      },
    ],
  },

  {
    slug: 'hrm-development',
    title: 'HRM Solutions',
    shortTitle: 'HRM',
    icon: 'UserRoundCog',
    category: 'HRM',
    featured: true,
    tagline:
      'Employee records, attendance and leave in one system, so HR stops rebuilding them by hand.',
    metaDescription:
      'HRM software development from CampusCreatives. Employee management, attendance, leave, payroll where supported, performance tracking and HR dashboards for businesses worldwide.',
    overview: [
      'Employee details usually end up split across a register, a spreadsheet and a payroll file nobody wants to open. HR then spends the week answering questions the system should answer straight away.',
      'We build HRM software around how your organisation actually operates. The shift patterns you run, the leave rules you apply, the approvals you need and the reports you are expected to produce.',
      'You end up with one system for people records, attendance and leave, plus dashboards for the numbers management asks about every month.',
    ],
    problems: [
      {
        title: 'Employee records live in a register',
        description:
          'Personal details, joining dates and role changes are written down and then found again by searching.',
      },
      {
        title: 'Attendance is worked out by hand',
        description:
          'Hours, overtime and late marks get calculated at month end, usually by one person, usually late.',
      },
      {
        title: 'Leave requests happen over WhatsApp',
        description:
          'Approvals sit in chat threads, so nobody can answer a question about balances without checking.',
      },
      {
        title: 'Payroll inputs get retyped',
        description:
          'The same attendance and leave numbers are copied into another system, which is where errors come from.',
      },
      {
        title: 'Management reports take days',
        description:
          'Headcount, attendance and leave trends are assembled by hand every single month.',
      },
    ],
    features: [
      {
        title: 'Employee records',
        description:
          'One record per person with their details, role, department, reporting line and joining date.',
      },
      {
        title: 'Attendance management',
        description:
          'Clock in and clock out, shift rosters, overtime and leave deductions worked out for you.',
      },
      {
        title: 'Leave management',
        description:
          'Leave types, balances, accrual rules and an approval chain people can actually follow.',
      },
      {
        title: 'Payroll support',
        description:
          'Payroll inputs and payslip generation, where your provider and local rules support it.',
      },
      {
        title: 'Performance tracking',
        description:
          'Goals, reviews and check-ins recorded against each person, with the history kept.',
      },
      {
        title: 'HR dashboards',
        description:
          'Headcount, attendance rates, leave balances, attrition and department breakdowns, live.',
      },
      {
        title: 'Documents and letters',
        description:
          'Employee documents stored against the record, with controlled access.',
      },
      {
        title: 'Roles and access',
        description:
          'Employees see their own record, managers see their team, HR sees the organisation.',
      },
    ],
    customisation: [
      {
        title: 'Your leave rules',
        description:
          'Leave types, eligibility, accrual and carry forward modelled on your policy, not a default.',
      },
      {
        title: 'Your shifts and rosters',
        description:
          'Fixed shifts, rotating rosters, flexible hours and night shifts, as you run them.',
      },
      {
        title: 'Your approval chains',
        description:
          'Escalation and delegation rules, so approvals reach the right person without chasing.',
      },
      {
        title: 'Payroll provider links',
        description:
          'Where your provider has an API, attendance and leave flow through to payroll automatically.',
      },
      {
        title: 'Performance frameworks',
        description:
          'Goal setting, review cycles and rating scales shaped around how you already review people.',
      },
      {
        title: 'Multiple entities',
        description:
          'Separate structures for group companies, branches or legal entities where you need them.',
      },
    ],
    deliverables: [
      'HRM web application with role based access',
      'Employee, attendance and leave modules',
      'Performance tracking module',
      'HR dashboards and reporting',
      'Employee self service portal',
      'Import of your existing records',
      'API and deployment documentation',
    ],
    tech: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT / session authentication',
      'Tailwind CSS',
    ],
    timeline:
      'Scoped per project, usually four to eight weeks depending on the modules in scope.',
    process: [
      {
        step: 1,
        title: 'Understand your policies',
        description:
          'We write down your leave rules, shift patterns, approval chains and reporting needs.',
      },
      {
        step: 2,
        title: 'Model and design',
        description:
          'We design the database and the screens employees and managers will use.',
      },
      {
        step: 3,
        title: 'Build the modules',
        description:
          'Records, attendance, leave and performance are built and tested.',
      },
      {
        step: 4,
        title: 'Dashboards and migration',
        description:
          'Reporting is built and your existing records are imported and checked.',
      },
      {
        step: 5,
        title: 'Test and roll out',
        description:
          'We test with real data, train employees and managers, and go live.',
      },
    ],
    faqs: [
      {
        q: 'Is payroll included?',
        a: 'That depends on your payroll provider and the rules you operate under. We can build the payroll inputs, feed attendance and leave through, and generate payslips where that is supported. We will tell you plainly what is and is not in scope before we start.',
      },
      {
        q: 'Can employees use it themselves?',
        a: 'Yes. There is a self service area where each employee can view their record, request leave, see their attendance and download their documents.',
      },
      {
        q: 'How is employee privacy handled?',
        a: 'Access follows roles. Employees see their own data, managers see their direct reports, HR sees the organisation, and every access is logged.',
      },
      {
        q: 'Can you import our existing records?',
        a: 'Yes. Employee lists, join dates, balances and past attendance can be imported from spreadsheets or CSV exports.',
      },
      {
        q: 'Does it work for shift based teams?',
        a: 'Yes. Rotating rosters, night shifts, flexible hours and overtime calculation are all supported.',
      },
    ],
  },

  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    icon: 'CodeXml',
    category: 'Custom Software',
    featured: true,
    tagline:
      'Software built around how your business works, rather than a tool bent to fit.',
    metaDescription:
      'Custom software development from CampusCreatives. Custom web applications, business automation, workflow management, API integrations and database driven applications for businesses worldwide.',
    overview: [
      'Some problems cannot be solved with a set of static pages. If your team loses hours every week copying data between systems, or your customers need to log in and manage something, you need an application.',
      'We build custom software with a React interface and a Node and MongoDB backend. Internal tools, customer portals, dashboards, and the workflow your business actually runs on.',
      'You own the code and the database. That means the software keeps working, keeps being improved, and never turns into something you cannot change.',
    ],
    problems: [
      {
        title: 'Your team repeats the same work',
        description:
          'Copying details between spreadsheets and retyping them into other systems burns hours every week.',
      },
      {
        title: 'Customers need a login',
        description:
          'If people need to track an order, download an invoice or manage a booking, they need accounts and protected pages.',
      },
      {
        title: 'Your tools do not talk to each other',
        description:
          'The gap between your website, your email, your accounts and your operations is where mistakes come from.',
      },
      {
        title: 'Spreadsheets have hit their limit',
        description:
          'When the data gets complicated enough that formulas break, a proper database is the sensible next step.',
      },
      {
        title: 'You are locked into a platform',
        description:
          'Some platforms make simple changes expensive or impossible. Code you own does not.',
      },
    ],
    features: [
      {
        title: 'Custom web applications',
        description:
          'An interface built around the exact tasks your users need to complete, nothing more.',
      },
      {
        title: 'Business automation',
        description:
          'Routine steps that run themselves: notifications, status changes, document generation, reminders.',
      },
      {
        title: 'Workflow management',
        description:
          'Approvals, handoffs and multi stage processes modelled on how the work really moves.',
      },
      {
        title: 'API integrations',
        description:
          'Connections to payment gateways, email, storage, maps or any system with a documented interface.',
      },
      {
        title: 'Database driven applications',
        description:
          'A properly designed data model, so information is stored once and used everywhere.',
      },
      {
        title: 'Accounts and roles',
        description:
          'Secure sign in with role based access, so people see only what they should.',
      },
      {
        title: 'Admin dashboard',
        description:
          'A control panel for managing the data your business runs on.',
      },
      {
        title: 'Reporting and dashboards',
        description:
          'Charts and summaries showing the numbers you actually make decisions on.',
      },
    ],
    customisation: [
      {
        title: 'Built around your process',
        description:
          'Screens, fields and states follow how the work is really done, including the awkward exceptions.',
      },
      {
        title: 'More than one company or brand',
        description:
          'Separate data, users and branding for group companies, brands or regions.',
      },
      {
        title: 'Language and currency',
        description:
          'Interface language, date formats and currency set up for the markets you operate in.',
      },
      {
        title: 'Rules that run themselves',
        description:
          'Conditional logic that removes manual steps without changing how people think.',
      },
      {
        title: 'Bring your data with you',
        description:
          'Data moved across from your current tools, cleaned and verified as it goes.',
      },
      {
        title: 'Your own branding',
        description:
          'The application carries your colours, your name and your email templates.',
      },
    ],
    deliverables: [
      'React front end application',
      'Node and Express REST API',
      'MongoDB database design and setup',
      'Accounts and role based access',
      'Admin dashboard',
      'Integrations as agreed',
      'API and deployment documentation',
    ],
    tech: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT / session authentication',
      'Tailwind CSS',
    ],
    timeline:
      'Scoped after we talk through the requirements, usually three to eight weeks.',
    process: [
      {
        step: 1,
        title: 'Work out the requirements',
        description:
          'We map the real workflow, including who does what and what happens when things go wrong.',
      },
      {
        step: 2,
        title: 'Design the data and screens',
        description:
          'The database and the screens are designed before we write any code.',
      },
      {
        step: 3,
        title: 'Build the backend',
        description:
          'Endpoints, accounts and validation are built and tested first.',
      },
      {
        step: 4,
        title: 'Build the interface',
        description:
          'The screens are developed against the tested backend.',
      },
      {
        step: 5,
        title: 'Test and deploy',
        description:
          'We test the whole flow end to end, then deploy and hand it over.',
      },
    ],
    faqs: [
      {
        q: 'How is custom software priced?',
        a: 'By scope, not by template. We quote once we understand the requirements, based on the screens, the roles involved and any integrations. You get a fixed price before work starts.',
      },
      {
        q: 'Will it work on mobile?',
        a: 'Yes. Applications are built to be responsive, so staff can use them on a phone when they are away from a desk.',
      },
      {
        q: 'Do we own the code and the data?',
        a: 'Yes. The source code and the database are handed over to you, hosted wherever you choose. There is no lock in.',
      },
      {
        q: 'Can it connect to what we already use?',
        a: 'Usually yes. We connect to payment gateways, email providers, storage and common business APIs through their documented interfaces.',
      },
      {
        q: 'What happens after launch?',
        a: 'Applications keep changing. We can agree a support arrangement, or you can extend the code yourself. It is yours, and it is documented.',
      },
    ],
  },

  {
    slug: 'digital-solutions',
    title: 'Digital Solutions',
    shortTitle: 'Digital',
    icon: 'Search',
    category: 'Digital Solutions',
    featured: true,
    tagline:
      'Getting found by search, understood by your customers, and kept healthy once it is live.',
    metaDescription:
      'Digital solutions from CampusCreatives. SEO, performance work, analytics setup, domain registration assistance, hosting and website maintenance, so your site stays found, fast and online.',
    overview: [
      'SEO means making a website easier to find and easier to trust for the people already searching for what you offer. It is slower than advertising and it keeps adding up, which is why it is worth doing properly.',
      'We start with the fundamentals. A site search engines can actually crawl, pages with clear metadata, a structure that matches how customers search, and content that answers real questions.',
      'Around that we handle the parts that keep a site healthy once it is live: performance, analytics, domain registration, hosting and ongoing maintenance, so your site stays registered, secure, fast and online without you having to think about it.',
    ],
    problems: [
      {
        title: 'You are invisible on Google',
        description:
          'Your competitors rank for the searches that bring them work, and you are not on the page.',
      },
      {
        title: 'You get the wrong kind of traffic',
        description:
          'Visitors who never convert cost you time and money and produce nothing.',
      },
      {
        title: 'Nobody finds you locally',
        description:
          'If you are not showing up when someone searches near you, you are losing nearby customers.',
      },
      {
        title: 'Search engines cannot read your site',
        description:
          'Broken links, missing metadata and a confusing structure all work against your visibility.',
      },
      {
        title: 'Your domain or hosting is about to lapse',
        description:
          'An unrenewed domain or a lapsing host takes the business offline without warning.',
      },
    ],
    features: [
      {
        title: 'Technical foundations',
        description:
          'Speed, mobile friendliness, crawlability, redirects, sitemaps and robots directives.',
      },
      {
        title: 'On page optimisation',
        description:
          'Unique titles, meta descriptions, heading structure and internal links on every key page.',
      },
      {
        title: 'Research that matters',
        description:
          'We map the searches your customers make and what they are really looking for.',
      },
      {
        title: 'Local SEO',
        description:
          'Optimisation for map and local results, including location and business structured data.',
      },
      {
        title: 'Structured data',
        description:
          'Schema markup for your business, services, articles and products.',
      },
      {
        title: 'Domain registration help',
        description:
          'Finding, registering and setting up your domain, with the account in your name.',
      },
      {
        title: 'Hosting setup',
        description:
          'Hosting that suits your site, with SSL, DNS and deployment all configured.',
      },
      {
        title: 'Maintenance',
        description:
          'Updates, backups, uptime monitoring and security patching after launch.',
      },
    ],
    customisation: [
      {
        title: 'The markets you sell in',
        description:
          'Local, national or international. The search strategy is built for where your customers are.',
      },
      {
        title: 'More than one language',
        description:
          'Language and region targeting for businesses serving several markets.',
      },
      {
        title: 'Content written for you',
        description:
          'Writing and optimising the pages that are missing from your site.',
      },
      {
        title: 'A maintenance plan',
        description:
          'A monthly scope covering updates, backups, monitoring and performance checks.',
      },
      {
        title: 'Analytics and reporting',
        description:
          'Measurement set up, and clear reporting on what changed and what improved.',
      },
      {
        title: 'Your name on the accounts',
        description:
          'Domains and hosting registered to you, with full credentials handed over.',
      },
    ],
    deliverables: [
      'SEO audit with a prioritised action list',
      'Technical fixes and structured data',
      'On page optimisation across key pages',
      'Local search optimisation',
      'Sitemap, robots.txt and canonical setup',
      'Domain registration and hosting setup',
      'Maintenance plan and reporting',
    ],
    tech: [
      'Google Search Console',
      'Google Analytics 4',
      'Lighthouse',
      'Schema.org',
      'React',
      'Vercel',
    ],
    timeline:
      'Technical fixes are usually live within the first two weeks. Ongoing work then continues monthly.',
    process: [
      {
        step: 1,
        title: 'Audit',
        description:
          'A technical, on page, local and competitor review to set a baseline.',
      },
      {
        step: 2,
        title: 'Prioritise',
        description:
          'We split quick wins from structural work so effort goes where it counts most.',
      },
      {
        step: 3,
        title: 'Make the changes',
        description:
          'Metadata, structure, schema, speed and internal links go live.',
      },
      {
        step: 4,
        title: 'Content',
        description: 'We write and optimise the content that fills the gaps we found.',
      },
      {
        step: 5,
        title: 'Measure and adjust',
        description:
          'We track results in Search Console and change what is not working.',
      },
    ],
    faqs: [
      {
        q: 'How long does SEO take to show results?',
        a: 'Technical fixes can show up within a few weeks. Competitive keyword positions usually take three to six months of steady work. Anyone promising page one next week is overpromising.',
      },
      {
        q: 'Do you guarantee rankings?',
        a: 'No. No honest provider can guarantee specific rankings, because search engines decide. What we guarantee is that the work gets done properly, the fixes go live, and you get honest reporting either way.',
      },
      {
        q: 'Do you write the content too?',
        a: 'Yes. Content that matches what your customers search for is one of the most useful parts of SEO, and we can write or improve it for you.',
      },
      {
        q: 'Is local SEO different?',
        a: 'Yes. Local SEO focuses on map listings, location pages and proximity signals. For a business serving a set area it is usually the quickest route to visible results.',
      },
      {
        q: 'Who owns the domain and hosting?',
        a: 'You do. Accounts are registered in your name and the credentials are handed over. We manage them for you, but nothing is locked away.',
      },
      {
        q: 'What does maintenance include?',
        a: 'Content and code updates, backups, uptime monitoring, security patching and a performance check each cycle. We agree the exact scope in advance.',
      },
    ],
  },
  {
    slug: 'mern-stack-development',
    title: 'MERN Stack Development',
    shortTitle: 'MERN Stack',
    icon: 'CodeXml',
    category: 'MERN Stack Development',
    featured: true,
    tagline:
      'One stack, one language, from the database all the way to the button on screen.',
    metaDescription:
      'MERN Stack development from CampusCreatives in Coimbatore. MongoDB, Express, React and Node.js applications built to be fast, maintainable and handed over with the source code.',
    overview: [
      'MERN is four technologies that all speak JavaScript: MongoDB for the data, Express for the server, React for the interface and Node.js to run it. Once a team works in one language, ideas travel from the database to the screen without being translated.',
      'That matters more than it sounds. A feature that needs a database change, a server route and a new screen is one feature, not three tickets in three languages.',
      'We build on the MERN Stack because it is what we know well and what we can hand over cleanly. You get the source code, the database schema and the documentation. Nothing sits in a proprietary builder waiting for us to come back.',
    ],
    problems: [
      {
        title: 'The site is slow and nobody knows why',
        description:
          'A front end that waits for a slow server, which waits for a slow query, which waits for a database that was never indexed.',
      },
      {
        title: 'Three languages, three sets of bugs',
        description:
          'A PHP front end, a Python service and a JavaScript app means three ways to do the same thing and three places for a mistake to hide.',
      },
      {
        title: 'You cannot find the developer who maintains it',
        description:
          'Code written in a language your next hire does not know is code you are stuck with.',
      },
      {
        title: 'Scaling means rewriting',
        description:
          'A stack chosen for one small site ends up carrying a shop ten times the size, with the same single server doing everything.',
      },
    ],
    features: [
      {
        title: 'MongoDB, modelled properly',
        description:
          'Collections and indexes designed around the way your business actually queries, rather than around whatever was quickest to write.',
      },
      {
        title: 'Express APIs that stay small',
        description:
          'Routes split by responsibility, with validation, error handling and rate limits in place from the start.',
      },
      {
        title: 'React, component by component',
        description:
          'A component library that matches your design, so a new page is assembled rather than rebuilt.',
      },
      {
        title: 'Node.js on the server',
        description:
          'The same language on both sides of the wire, with process management and graceful restarts.',
      },
      {
        title: 'Authentication done properly',
        description:
          'Hashed passwords, session or token handling, role checks on every protected route.',
      },
      {
        title: 'Deployment you can repeat',
        description:
          'A documented build and deploy pipeline, so the next release is a command rather than an afternoon.',
      },
      {
        title: 'Tests around the parts that matter',
        description:
          'Coverage on the logic that would cost you money if it broke, not on the parts that only render text.',
      },
    ],
    customisation: [
      {
        title: 'Your own database shape',
        description:
          'We model the schema around your business. Bring an existing database and we will work with its structure rather than replacing it.',
      },
      {
        title: 'The interfaces you already use',
        description:
          'Payment gateways, messaging, email, storage, maps. We work with the providers you have already chosen.',
      },
      {
        title: 'Real time where it helps',
        description:
          'Live order status, chat, notifications. Added only where they remove a real wait for the person using it.',
      },
      {
        title: 'Roles and permissions',
        description:
          'One application serving a customer, a support agent and an administrator, with each seeing only what they should.',
      },
      {
        title: 'Your own hosting',
        description:
          'A VPS, a container platform or a managed host. We write the deployment for the platform you actually have.',
      },
    ],
    deliverables: [
      'The full source code, in your own repository',
      'Database schema and seed data',
      'A documented API with every endpoint listed',
      'Environment setup instructions',
      'A repeatable build and deploy pipeline',
      'Tests for the core logic',
      'A handover walkthrough and written documentation',
    ],
    tech: [
      'MongoDB',
      'Express',
      'React',
      'Node.js',
      'Vite',
      'Tailwind CSS',
    ],
    timeline:
      'Usually four to ten weeks, depending on how much of the business the software has to cover.',
    process: [
      {
        step: 1,
        title: 'Discovery',
        description:
          'We map the process the software has to support, the data it holds and the people who will use it.',
      },
      {
        step: 2,
        title: 'Planning',
        description:
          'The schema, the API and the screens are agreed in writing before anybody starts typing.',
      },
      {
        step: 3,
        title: 'Implementation',
        description:
          'The server, the data and the interface are built in short cycles you can see running.',
      },
      {
        step: 4,
        title: 'Testing',
        description:
          'Every endpoint is tested from the outside, and the whole thing is checked on a phone and on slow data.',
      },
      {
        step: 5,
        title: 'Final report',
        description:
          'You get the code, the documentation and a walkthrough of how to run and change it.',
      },
    ],
    faqs: [
      {
        q: 'Why MERN rather than something else?',
        a: 'Because JavaScript runs on the server, in the browser and in the database layer, so there is one language across the whole application. It also means the code you get is easy to hand to another developer.',
      },
      {
        q: 'Can you work with our existing database?',
        a: 'Yes. We will look at the structure you have and design around it where that makes sense, rather than insisting on a rebuild.',
      },
      {
        q: 'Do I own the code?',
        a: 'Yes. The repository is yours, in your name, from the first commit. There is no licence fee and no dependency on us.',
      },
      {
        q: 'What happens if you are unavailable later?',
        a: 'You should not need us for small changes, because you own the code and it is documented. If you do want us, that is a support arrangement we quote separately.',
      },
      {
        q: 'How does this differ from custom software development?',
        a: 'MERN Stack development is the same work with a specific, well understood set of technologies. Custom software development is for when the shape of the problem does not fit those assumptions.',
      },
    ],
  },
  {
    slug: 'ai-integration-automation',
    title: 'AI Integration and Automation',
    shortTitle: 'AI and Automation',
    icon: 'Cpu',
    category: 'AI Integration and Automation',
    featured: true,
    tagline:
      'Take the repetitive part of the work off your team, and put a language model on the parts that need one.',
    metaDescription:
      'AI integration and workflow automation from CampusCreatives in Coimbatore. Language models, document processing, reporting and handovers connected to the systems you already run.',
    overview: [
      'Most businesses do not have a data problem. They have a repetition problem. The same email gets read, the same enquiry gets copied into a spreadsheet, the same report gets assembled every Friday, and a person does it every time.',
      'Automation removes that repetition. We connect the systems you already run, so information moves on its own and arrives where it is needed. Where a task genuinely needs judgement or language, we add a language model to it, with a person still in charge of the decisions that matter.',
      'The useful part is not the model. It is the hours back, and the fact that nothing falls between two systems any more.',
    ],
    problems: [
      {
        title: 'Work is copied between systems by hand',
        description:
          'An enquiry in one place, a spreadsheet somewhere else, and a message to the team in a third.',
      },
      {
        title: 'The same question gets answered by hand',
        description:
          'Staff answering the same enquiry about opening hours, pricing or delivery every single day.',
      },
      {
        title: 'Reporting takes a day of the week',
        description:
          'Pulling figures out of three systems to write a summary that was the same last week.',
      },
      {
        title: 'Documents arrive and nothing happens',
        description:
          'Invoices, applications and forms land in an inbox and wait for somebody to notice and read them.',
      },
      {
        title: 'Knowledge leaves with the person who has it',
        description:
          'The answer to a common question lives in one colleague’s head and leaves with them.',
      },
    ],
    features: [
      {
        title: 'A workflow map before any tool',
        description:
          'We draw the process as it is now, mark the parts that repeat, and only then decide what to automate.',
      },
      {
        title: 'Integrations that hold up',
        description:
          'Your CRM, your store, your email, your accounting. Connected properly, with errors reported rather than swallowed.',
      },
      {
        title: 'Language models where they earn their place',
        description:
          'Drafting, summarising, classifying and extracting. Not for decisions that need a person accountable.',
      },
      {
        title: 'Document handling',
        description:
          'Reading an invoice or an application and pulling the useful fields out of it automatically.',
      },
      {
        title: 'Reporting that runs itself',
        description:
          'The weekly summary built and sent on time, from the same numbers every week.',
      },
      {
        title: 'Human approval where it counts',
        description:
          'Anything with a consequence stops and asks a person. The system never sends on its own.',
      },
      {
        title: 'A record of what happened',
        description:
          'Every automated action is logged, so you can see what the system did and why.',
      },
    ],
    customisation: [
      {
        title: 'Your tools, not ours',
        description:
          'We automate inside the software you already pay for. If a new tool is genuinely needed, we will say so and explain why.',
      },
      {
        title: 'Your own data, your own rules',
        description:
          'Prompts, tone and decision rules are written down and agreed with you, so the output sounds like your business.',
      },
      {
        title: 'The level of caution you need',
        description:
          'Some steps run automatically, some need approval, some are only ever a suggestion. You choose which is which.',
      },
      {
        title: 'Volume aware',
        description:
          'Built for the number of enquiries you actually get, with a sensible ceiling for a busy month.',
      },
    ],
    deliverables: [
      'A written map of the process before and after',
      'The integrations, running in your environment',
      'Documented prompts and decision rules',
      'Approval steps where they were agreed',
      'Logging and alerting for the automated steps',
      'An explanation of what it does and what it does not',
      'A handover walkthrough with the documentation',
    ],
    tech: [
      'Node.js',
      'Express',
      'React',
      'MongoDB',
      'REST APIs',
      'Webhooks',
      'Model APIs',
    ],
    timeline:
      'Usually three to eight weeks for a first workflow, longer if several processes need rebuilding.',
    process: [
      {
        step: 1,
        title: 'Discovery',
        description:
          'We find the tasks that repeat, the people who repeat them and what a good result looks like.',
      },
      {
        step: 2,
        title: 'Planning',
        description:
          'Each task is marked automate, assist or leave alone, and the plan is agreed before anything is built.',
      },
      {
        step: 3,
        title: 'Implementation',
        description:
          'We build the workflow, starting with the part that saves the most time and carries the least risk.',
      },
      {
        step: 4,
        title: 'Testing',
        description:
          'The workflow is run against real examples, including the awkward ones, until it behaves.',
      },
      {
        step: 5,
        title: 'Final report',
        description:
          'You get the documentation, the logs and a plain explanation of what now happens without you.',
      },
    ],
    faqs: [
      {
        q: 'Will this replace our team?',
        a: 'No. It removes the parts of the work nobody wanted to do. Your team keeps the judgement, the conversations and the decisions that need a person.',
      },
      {
        q: 'Which model do you use?',
        a: 'Whichever fits the task and the terms you are comfortable with. We keep the provider behind a thin layer, so it can be changed later without rewriting the workflow.',
      },
      {
        q: 'What happens to our data?',
        a: 'That is part of the planning conversation. We document exactly what is sent where, and if a step cannot be done without sending data somewhere you do not want it sent, we say so.',
      },
      {
        q: 'Can we see what it did?',
        a: 'Yes. Every automated action is logged with its input and its output, so anything can be checked afterwards.',
      },
      {
        q: 'What if the model gets it wrong?',
        a: 'That is why approval steps exist. The steps with consequences stop and wait for a person, and nothing is sent to a customer without that check.',
      },
    ],
  },

  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    icon: 'Palette',
    category: 'UI/UX Design',
    featured: true,
    tagline:
      'Design that answers the question before it gets asked.',
    metaDescription:
      'UI and UX design from CampusCreatives in Coimbatore. Website interface design, dashboard design, responsive interfaces and user experience work that makes software easier to use.',
    overview: [
      'A screen that looks good and one that works are not always the same thing. We design for the second and let the first follow from it.',
      'We start by working out what someone is trying to do on each screen, what they already know, and what happens when they get it wrong. Then we design the shortest path between the two.',
      'You get working files and a build that matches them. If you are having a website built as well, the design carries straight through into the build, with nothing lost in the handover.',
    ],
    problems: [
      {
        title: 'Nobody knows where to click',
        description:
          'When two things look the same and neither looks like a button, people leave. Clear hierarchy fixes most of this on its own.',
      },
      {
        title: 'The form asks for too much',
        description:
          'Long forms with fields that are not obviously needed are the most common reason people abandon a checkout or an enquiry.',
      },
      {
        title: 'It only makes sense to you',
        description:
          'A layout that is obvious to the person who built it is often confusing to everyone else. Design is tested with people who were not in the conversation.',
      },
      {
        title: 'The dashboard is a wall of numbers',
        description:
          'Charts and totals with nothing to act on. A dashboard should tell you what changed and what to do about it.',
      },
    ],
    features: [
      {
        title: 'Website UI design',
        description:
          'Full page designs for marketing sites, landing pages and stores, built around one clear action per screen.',
      },
      {
        title: 'Dashboard design',
        description:
          'Admin panels and reporting views where the important numbers are obvious and the filters behave the way people expect.',
      },
      {
        title: 'Responsive interfaces',
        description:
          'The same screen designed for a phone, a tablet and a desktop, rather than one layout squeezed until it fits.',
      },
      {
        title: 'User experience optimisation',
        description:
          'We look at where people drop out and why, then fix the specific step that is losing them.',
      },
      {
        title: 'Wireframes before pixels',
        description:
          'Structure is agreed on cheap wireframes first, so the expensive work only starts once the shape is right.',
      },
      {
        title: 'Design that survives the build',
        description:
          'Components, states and spacing rules, so the built product matches the design instead of drifting from it.',
      },
    ],
    customisation: [
      {
        title: 'Your brand, carried through',
        description:
          'Colour, type, spacing and tone taken from your existing identity and extended to cover the screens you do not have yet.',
      },
      {
        title: 'Designed for your content',
        description:
          'Real copy, real product names and real numbers, because placeholder text hides the problems that matter.',
      },
      {
        title: 'Accessible by default',
        description:
          'Contrast, focus states and screen reader order are part of the design, not an afterthought at the end.',
      },
      {
        title: 'A component library',
        description:
          'Reusable pieces with clear states, so the next screen is faster and stays consistent.',
      },
      {
        title: 'Dark or light, whichever reads',
        description:
          'We follow what suits the content and the environment rather than what is fashionable this month.',
      },
      {
        title: 'Motion that helps',
        description:
          'Transitions that explain where something went, kept short and skippable for reduced motion.',
      },
    ],
    deliverables: [
      'Wireframes for every screen',
      'High fidelity designs for desktop, tablet and phone',
      'A reusable component library',
      'A written style guide',
      'Design files in the format you need',
      'A design to build handover',
    ],
    tech: ['Figma', 'React', 'Tailwind CSS', 'Motion'],
    timeline:
      'Usually one to two weeks for a marketing site, longer for a multi-screen application.',
    process: [
      {
        step: 1,
        title: 'Understand the task',
        description:
          'We work out what people are trying to do on each screen and what happens when they get it wrong.',
      },
      {
        step: 2,
        title: 'Wireframes',
        description:
          'The structure is agreed on cheap wireframes before any detailed design work starts.',
      },
      {
        step: 3,
        title: 'Visual design',
        description:
          'Layout, colour, type and detail, in your brand and with your real content in it.',
      },
      {
        step: 4,
        title: 'Review and refine',
        description:
          'You see it on a phone and on a desktop, and the changes happen while they are still cheap.',
      },
      {
        step: 5,
        title: 'Hand over for the build',
        description:
          'Components, states and rules, so what gets built matches what was designed.',
      },
    ],
    faqs: [
      {
        q: 'Can you design a site without building it?',
        a: 'Yes. We design and hand over the files and the component library, and it can be built by us or by whoever is building it. We are happy to work alongside another developer.',
      },
      {
        q: 'What do you need from me to start?',
        a: 'Your logo and brand files if you have them, your real content, and an honest answer about what the screen is for. Content is usually what holds a design up, so the sooner we have it the better.',
      },
      {
        q: 'Do you design for phones as well as desktops?',
        a: 'Every screen is designed for the phone first and then extended upwards. One layout squeezed to fit everything is how sites end up hard to use on a phone.',
      },
      {
        q: 'How many revisions are included?',
        a: 'We work in rounds rather than counting them, so the number of changes is not the thing that decides the schedule. Two rounds of changes are included in the price, and we will tell you if we think something needs another one.',
      },
      {
        q: 'Do you do user testing?',
        a: 'We do lightweight testing with a few people who are not part of the project, which is enough to catch the obvious problems. A full research study is a different job and we will say so.',
      },
      {
        q: 'Can you redesign an existing website?',
        a: 'Yes, and we start by looking at what is already there rather than throwing it away. Sometimes the content and structure are fine and only the look needs work.',
      },
    ],
  },

  {
    slug: 'seo-services',
    title: 'SEO Services',
    shortTitle: 'SEO',
    icon: 'Target',
    category: 'SEO & Search Visibility',
    featured: true,
    tagline: 'Get found by the right people, in search and in AI.',
    metaDescription:
      'Professional SEO services in Coimbatore. On-page SEO, technical SEO, keyword research, local SEO, content optimisation, AEO and GEO from CampusCreatives.',
    techNote:
      'These are the tools and platforms our SEO work is built on. Each one gives us the data to make decisions based on what is actually happening in search, not guesswork.',
    overview: [
      'Most websites get built and then hope for traffic. We work the other way: understanding what your customers search for first, then making sure your website is the one they find.',
      'We cover on-page optimisation, technical SEO, keyword research, local search, content strategy, and optimisation for AI search tools including AEO and GEO. Each is a distinct piece of work and we do not bundle them when only one is needed.',
      'SEO takes time. Technical fixes can show results within weeks. Competitive keyword positions usually take three to six months of consistent work. We report honestly either way, and we never promise specific rankings.',
    ],
    problems: [
      {
        title: 'Your website is invisible on Google',
        description:
          'Your competitors rank for the searches that bring them work. You have a website, but nobody finds it.',
      },
      {
        title: 'You are getting the wrong traffic',
        description:
          'Visitors who have no interest in what you sell cost you time and money and produce nothing.',
      },
      {
        title: 'Nobody finds you locally',
        description:
          'If you are not showing up when someone nearby searches for what you do, you are losing those customers.',
      },
      {
        title: 'Your content does not answer real questions',
        description:
          'Pages that do not match what people actually search for will not rank, however well written they are.',
      },
      {
        title: 'AI search tools do not mention your business',
        description:
          'As more searches happen through AI assistants and AI overviews, businesses with weak entity signals are left out.',
      },
    ],
    features: [
      {
        title: 'On-Page SEO',
        description:
          'Title tags, meta descriptions, heading structure, keyword placement, internal linking and image optimisation on every page that matters.',
      },
      {
        title: 'Technical SEO',
        description:
          'Crawlability, indexing, page speed, Core Web Vitals, schema markup, canonical URLs and sitemap management.',
      },
      {
        title: 'Keyword Research',
        description:
          'Primary and long-tail keyword research, People Also Ask coverage, competitor gap analysis and keyword mapping to pages.',
      },
      {
        title: 'Content SEO',
        description:
          'Writing and optimising website content, service pages, landing pages and blog posts around what your customers search for.',
      },
      {
        title: 'Local SEO',
        description:
          'Google Business Profile optimisation, location-specific content, LocalBusiness schema and NAP consistency.',
      },
      {
        title: 'AEO',
        description:
          'Structuring content to appear as direct answers in Google AI Overviews using clear formatting, FAQs and relevant structured data.',
      },
      {
        title: 'GEO',
        description:
          'Making your business easy for AI search tools to understand, cite and recommend through entity consistency and topical authority.',
      },
      {
        title: 'SEO Audit',
        description:
          'A prioritised report covering technical health, on-page optimisation, content gaps and local search performance.',
      },
    ],
    customisation: [
      {
        title: 'Your market and location',
        description:
          'Local, national or international. Strategy is built for where your customers are searching.',
      },
      {
        title: 'Your existing website',
        description:
          'We work with any website platform. No rebuild is required for SEO improvements.',
      },
      {
        title: 'Content written for you',
        description:
          'We write, rewrite or optimise the pages that are missing or underperforming.',
      },
      {
        title: 'Ongoing or one-off',
        description:
          'An SEO audit and fix as a one-off project, or ongoing monthly optimisation and reporting.',
      },
    ],
    deliverables: [
      'SEO audit with prioritised action list',
      'On-page optimisation across key pages',
      'Technical SEO fixes',
      'Keyword research and mapping document',
      'Content written or optimised for target searches',
      'Local SEO setup and Google Business Profile guidance',
      'Schema markup implementation',
      'Monthly reporting (ongoing engagements)',
    ],
    tech: [
      'Google Search Console',
      'Google Analytics',
      'Screaming Frog',
      'Ahrefs',
      'Rank Math SEO',
      'Schema.org',
    ],
    timeline:
      'An audit is usually delivered within one week. Ongoing optimisation is scoped monthly.',
    process: [
      {
        step: 1,
        title: 'Audit and baseline',
        description:
          'Technical, on-page and competitor analysis to establish where you stand.',
      },
      {
        step: 2,
        title: 'Keyword research',
        description:
          'We map the searches your customers make, their intent, and which pages should rank for each.',
      },
      {
        step: 3,
        title: 'On-page and technical fixes',
        description:
          'Metadata, heading structure, internal links, schema and technical corrections go live.',
      },
      {
        step: 4,
        title: 'Content',
        description:
          'Pages written or optimised to match the keyword map, with structured content that works for AI search.',
      },
      {
        step: 5,
        title: 'Measure and adjust',
        description:
          'Results tracked in Google Search Console with honest reporting and adjustments each month.',
      },
    ],
    faqs: [
      {
        q: 'How long does SEO take to show results?',
        a: 'Technical fixes can show improvements within a few weeks. Competitive keyword positions usually take three to six months of consistent work. Anyone promising first-page rankings by next week is overpromising.',
      },
      {
        q: 'Do you guarantee rankings?',
        a: 'No. No honest SEO provider can guarantee specific positions, because search engines decide where pages rank. We guarantee that the work is done properly and that you receive honest reporting on what changed.',
      },
      {
        q: 'What is the difference between on-page SEO and technical SEO?',
        a: 'On-page SEO is about the visible content and structure of each page: titles, headings, copy and internal links. Technical SEO is about how the website is built and how search engines read it: speed, crawlability, indexing, schema and redirects.',
      },
      {
        q: 'What is AEO?',
        a: 'Answer Engine Optimisation is structuring content so it appears as direct answers in search results and AI-generated overviews. It involves clear question-and-answer formats, FAQ markup and direct, factual writing.',
      },
      {
        q: 'What is GEO?',
        a: 'Generative Engine Optimisation prepares your content to be cited and recommended by AI search tools such as ChatGPT, Perplexity and Google AI Mode. It focuses on entity clarity, topical authority, source-backed content and consistent information across the web.',
      },
      {
        q: 'Do you offer SEO for websites not built by you?',
        a: 'Yes. We can audit and optimise any website regardless of who built it or which platform it runs on.',
      },
      {
        q: 'How much does SEO cost?',
        a: 'That depends on how much needs doing and whether you need a one-off project or ongoing work. A technical audit with an action list is a fixed-scope project. Ongoing optimisation is scoped monthly. We quote once we have looked at the site.',
      },
    ],
  },

  {
    slug: 'digital-branding',
    title: 'Digital Branding',
    shortTitle: 'Branding',
    icon: 'Sparkles',
    category: 'Digital Branding',
    featured: true,
    tagline:
      'A look that stays recognisable at every size.',
    metaDescription:
      'Digital branding from CampusCreatives in Coimbatore. Brand identity, logo design, social media creatives and marketing assets that look the same everywhere they appear.',
    overview: [
      'Branding is not one logo. It is the set of decisions that make your work recognisable in a feed, on a shop window, in an invoice and on a phone screen.',
      'We build the identity around how you actually look: your colours, your type, your photographs, and the way you want to be read. Then we make sure it holds up everywhere it gets used.',
      'You get files you can hand to a printer, a developer, or the next person who needs to make something for you, and a short set of rules explaining how they are meant to be used.',
    ],
    problems: [
      {
        title: 'Your work looks like everyone else',
        description:
          'When every competitor uses the same stock colour and the same free typeface, nobody remembers who made it.',
      },
      {
        title: 'The logo does not scale',
        description:
          'A mark that works on a business card falls apart on a phone screen or gets lost on a dark background.',
      },
      {
        title: 'Every post looks different',
        description:
          'Social feeds with no consistency get scrolled past. A fixed set of sizes and templates fixes it in a week.',
      },
      {
        title: 'Nobody else can use it',
        description:
          'If a designer is the only person who can make something for you, every piece of work is slow and expensive.',
      },
    ],
    features: [
      {
        title: 'Brand identity',
        description:
          'Colour, type, spacing and tone, assembled into a set of rules that anyone can follow.',
      },
      {
        title: 'Logo design',
        description:
          'A primary mark plus the variations it needs to stay legible on small screens and in single colour.',
      },
      {
        title: 'Social media creatives',
        description:
          'Templates in the sizes people actually post, so a normal week of content takes an hour, not a day.',
      },
      {
        title: 'Digital marketing assets',
        description:
          'Banners, ad sets, email headers and pitch slides, all built from the same set of parts.',
      },
      {
        title: 'Built to be used',
        description:
          'Files organised and named so a designer, a developer or a printer can pick them up without a briefing.',
      },
      {
        title: 'Yours to keep',
        description:
          'Source files and full usage rights, so the identity is not held back from you.',
      },
    ],
    customisation: [
      {
        title: 'Your colours, tested',
        description:
          'Your palette checked for contrast on screen and in print, with the accessible versions picked rather than guessed.',
      },
      {
        title: 'Type with a licence',
        description:
          'Fonts chosen from fonts you are allowed to use commercially, so nothing has to be taken down later.',
      },
      {
        title: 'A voice as well as a look',
        description:
          'How you write is part of the brand, from a caption to a support reply, so the tone holds across every channel.',
      },
      {
        title: 'Templates for the team',
        description:
          'Editable templates for posts, stories and presentations, so the identity stays consistent when we are not involved.',
      },
      {
        title: 'Photography direction',
        description:
          'How your own photos should be shot and cropped, which is usually what makes or breaks a feed.',
      },
      {
        title: 'Light and dark versions',
        description:
          'Marks and colours prepared for both, because most feeds have a dark mode and a white one.',
      },
    ],
    deliverables: [
      'Primary logo with alternates and a clear space rule',
      'Colour palette with hex, RGB and print values',
      'Typeface choices and pairing rules',
      'Social media templates in the sizes you need',
      'A one page brand guide',
      'Source files in open formats',
    ],
    tech: ['Figma', 'Illustrator', 'Photoshop', 'Canva'],
    timeline:
      'Usually one to two weeks for an identity, plus a few days for the templates and the guide.',
    process: [
      {
        step: 1,
        title: 'Look at what you have',
        description:
          'We review what exists, what you are aiming at and how your competitors are presenting themselves.',
      },
      {
        step: 2,
        title: 'Directions',
        description:
          'Two or three distinct routes, so the choice is made between real options rather than in the abstract.',
      },
      {
        step: 3,
        title: 'Refine the chosen route',
        description:
          'The direction that works is developed properly, with the alternates and the small sizes handled.',
      },
      {
        step: 4,
        title: 'Build the system',
        description:
          'Templates, the guide and the files, so the identity is usable by more than just us.',
      },
      {
        step: 5,
        title: 'Hand over and show',
        description:
          'A walkthrough of the rules and the files, so nothing sits in a folder nobody opens again.',
      },
    ],
    faqs: [
      {
        q: 'Do you work with an existing logo?',
        a: 'Yes. If you already have a mark that works, we build the rest of the identity around it rather than replacing it. If it does not hold up at small sizes, we will tell you honestly before anything is redrawn.',
      },
      {
        q: 'Can you match a logo you already have?',
        a: 'We can work from a reference, but we will not copy an existing identity exactly. What we can do is produce something in the same spirit that is properly yours to use.',
      },
      {
        q: 'Do I need the full brand identity?',
        a: 'No. A logo with a small set of rules is often enough to start, and the rest can come later. We will tell you what is worth doing now and what can wait.',
      },
      {
        q: 'Will the templates work for someone who is not a designer?',
        a: 'Yes, that is the point of them. We keep them simple and label them clearly, and we show your team how to use them.',
      },
      {
        q: 'Who owns the files?',
        a: 'You do, in full. Source files, exports and usage rights are yours, and there is no licence to renew.',
      },
      {
        q: 'Do you also build the website?',
        a: 'Often, yes, and it makes the identity work better, because the same parts are used in both. If you only want the branding, that is a perfectly good project on its own.',
      },
    ],
  },
]

/**
 * The order the services are presented in.
 *
 * This is how we talk about the work, from the site a customer sees through
 * to the systems behind it and the tools that keep it found and healthy.
 */
const SERVICE_ORDER = [
  'website-development',
  'ecommerce-development',
  'ui-ux-design',
  'mern-stack-development',
  'crm-development',
  'hrm-development',
  'custom-software-development',
  'ai-integration-automation',
  'digital-branding',
  'digital-solutions',
  'seo-services',
]

export const services = SERVICE_ORDER.map((slug) =>
  SERVICE_LIST.find((service) => service.slug === slug),
).filter(Boolean)

/** Lookup helper used by the router and detail pages. */
export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug) ?? null
}

/** Services surfaced on the homepage grid, in catalogue order. */
export const featuredServices = services.filter((service) => service.featured)
