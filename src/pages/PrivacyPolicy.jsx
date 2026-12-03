import LegalPage from '../components/layout/LegalPage.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { breadcrumbSchema } from '../config/seo.js'
import { LEGAL } from '../config/legal.js'

const UPDATED = '2 December 2026'

/**
 * The registered entity, read from the legal configuration.
 *
 * Until the owner confirms the registered name and the country of
 * registration, this reads as the trading name and a note. Nothing is
 * invented, and the gap is listed at the top of the page.
 */
const OPERATED_BY = LEGAL.legalName || 'the business that trades as CampusCreatives'
const REGISTERED_IN = LEGAL.registration || 'a business registered in India'

const SECTIONS = [
  {
    heading: '1. Introduction',
    paragraphs: [
      'This Privacy Policy explains how CampusCreatives collects, uses and protects the personal information of visitors to campuscreatives.in and of the clients we work with.',
      `CampusCreatives is operated by ${OPERATED_BY}, ${REGISTERED_IN}. If you have questions about this policy or how we handle your information, contact us using the details at the end of this document.`,
    ],
  },
  {
    heading: '2. Information we collect',
    paragraphs: ['We only collect the information we need to respond to you and to deliver our services. This typically includes:'],
    list: [
      'Information you give us directly: your name, email address, phone number, business name, the country you are in, and the details you include in an enquiry form or message.',
      'Details of the services you ask about, your stated budget range, and your preferred method of contact.',
      'Technical information collected automatically, such as your IP address, browser type, device type and the pages you visit, collected through analytics and server logs.',
      'Website content and materials you provide for a project, which we use only to deliver the work you have commissioned.',
    ],
    note: 'We do not ask for, and you should not send us, sensitive personal information such as financial account details, government identifiers, passwords, or the personal data of other people.',
  },
  {
    heading: '3. How we use your information',
    list: [
      'To respond to your enquiries and to prepare quotes for our services.',
      'To deliver, support and maintain websites and applications we build for you.',
      'To send you project updates and handover documentation during and after an engagement.',
      'To understand how the website is used so we can improve its performance and content.',
      'To meet our legal, tax and record-keeping obligations.',
    ],
    note: 'We do not sell your personal information, and we do not share it with third parties for their own marketing purposes.',
  },
  {
    heading: '4. Cookies and analytics',
    paragraphs: [
      'This website may set cookies and use analytics tools to understand aggregate usage. These help us see which pages are useful and where the site is slow.',
      'Where analytics is enabled, nothing loads until you have agreed to it. A short notice appears the first time you visit, and your choice is remembered. Declining means no analytics code is loaded at all.',
      'Any analytics provider we use is configured with IP anonymisation where the provider supports it, and loads only after you have loaded the page.',
      'You can block or delete cookies through your browser settings. Doing so may affect how some parts of the site behave, although the core content will remain readable.',
    ],
  },
  {
    heading: '5. Third-party services',
    paragraphs: [
      'Some parts of this website rely on third-party providers. They process information on our behalf under their own privacy terms, and we have chosen them with data minimisation in mind:',
    ],
    list: [
      'An email delivery service (currently Resend) that transmits the contents of an enquiry form to our inbox so we can reply to you. The form is submitted to our own server, which then sends the email, so your details are never handled by a third-party form widget in your browser.',
      'A hosting and content delivery platform (currently Vercel) that serves the website files and basic request logs.',
      'A font provider that serves the typefaces used on the site.',
      'An analytics provider, if and when Google Analytics 4 is enabled on the site.',
      'Social platforms, if you choose to follow or contact us through Instagram, WhatsApp or email.',
    ],
    note: 'If you contact us through a third-party messaging platform, your enquiry is also subject to that platform’s own privacy policy and data processing.',
  },
  {
    heading: '6. Information submitted through the contact form',
    paragraphs: [
      'When you send us an enquiry we collect the details you type in: your name, email address, phone number with its international dialling code, the country you selected, an optional business name, the service you are interested in, an optional budget range, your preferred contact method and your description of the project.',
      'We use this information only to respond to you and to prepare a quotation. It is transmitted to our own server, which forwards it to our business inbox through our email provider; it is not stored in a marketing database and it is not sold or shared for advertising.',
      'Enquiry submissions are also protected by a hidden field and a rate limit, and every submission is validated on the server as well as in your browser.',
    ],
  },
  {
    heading: '7. Sharing your information',
    paragraphs: ['We share personal information only in these situations:'],
    list: [
      'With service providers who help us run the business, where they need the information to do so and are bound to protect it.',
      'Where we are legally required to disclose it, for example in response to a valid legal process.',
      'With your consent, where you have asked us to introduce you to another party.',
    ],
  },
  {
    heading: '8. Data retention and security',
    paragraphs: [
      'Enquiry information is kept for as long as it is useful to us and you, typically until a project concludes and for a reasonable period afterwards so we can answer questions about it. Client project files are retained for the duration of the engagement and for a reasonable period afterwards for support and handover purposes.',
      'All measures are reasonable and appropriate to the size of our business, but no method of transmission or storage is completely secure. Please do not send us confidential information you would be unhappy to see lost or misdirected.',
    ],
  },
  {
    heading: '9. Your rights',
    paragraphs: [
      'Depending on where you live, you may have the right to ask us to give you a copy of the personal information we hold about you, to correct inaccurate information, to delete information we no longer need, or to object to how we use it.',
      'To make any of these requests, email us. We will respond within the time required by applicable law and will not require an unreasonable amount of information to verify your request.',
      'You also have the right to complain to your local data protection authority if you believe we have handled your information improperly.',
    ],
  },
  {
    heading: '10. Children',
    paragraphs: [
      'This website is a business website and is not directed at children. We do not knowingly collect information from anyone under the age of 18.',
    ],
  },
  {
    heading: '11. Changes to this policy',
    paragraphs: [
      'We may update this policy as the site or our services change. When we do, we will revise the “last updated” date at the bottom of this page. Material changes affecting how we use your information will be brought to your attention where appropriate.',
    ],
  },
]

export default function PrivacyPolicy() {
  useSeo({
    title: 'Privacy Policy',
    description:
      'How CampusCreatatives collects, uses and protects the personal information of visitors to campuscreatives.in, including cookies, analytics, third-party services and your rights.',
    canonical: '/privacy-policy',
    jsonLd: [
      breadcrumbSchema([
        { label: 'Home', to: '/' },
        { label: 'Privacy Policy', to: '/privacy-policy' },
      ]),
    ],
  })

  return (
    <LegalPage
      title="Privacy Policy"
      description="How we collect, use and protect the information you share with CampusCreatives."
      updated={UPDATED}
      sections={SECTIONS}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Privacy Policy', to: '/privacy-policy' },
      ]}
    />
  )
}
