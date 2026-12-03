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

/** The six service areas, each with the work that sits under it. */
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
    label: 'HRM Solutions',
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
    key: 'SEO & Digital Services',
    label: 'SEO & Digital Services',
    summary:
      'Getting found by search, staying registered, and keeping the site healthy.',
    items: [
      'SEO optimisation',
      'Domain registration assistance',
      'Hosting setup',
      'Website maintenance',
    ],
  },
]

export const services = [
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
    slug: 'seo-digital-services',
    title: 'SEO & Digital Services',
    shortTitle: 'SEO & Digital',
    icon: 'Search',
    category: 'SEO & Digital Services',
    featured: true,
    tagline:
      'Getting found by search, staying registered, and keeping the site healthy.',
    metaDescription:
      'SEO and digital services from CampusCreatives. Search optimisation, domain registration assistance, hosting setup and website maintenance, so your site stays found, secure and online.',
    overview: [
      'SEO means making a website easier to find and easier to trust for the people already searching for what you offer. It is slower than advertising and it keeps adding up, which is why it is worth doing properly.',
      'We start with the fundamentals. A site search engines can actually crawl, pages with clear metadata, a structure that matches how customers search, and content that answers real questions.',
      'Alongside that we handle the practical side: domain registration, hosting and ongoing maintenance, so your site stays registered, secure and online without you having to think about it.',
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
]

/** Lookup helper used by the router and detail pages. */
export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug) ?? null
}

/** Services surfaced on the homepage grid, in catalogue order. */
export const featuredServices = services.filter((service) => service.featured)
