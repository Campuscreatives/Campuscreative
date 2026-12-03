import LegalPage from '../components/layout/LegalPage.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { breadcrumbSchema } from '../config/seo.js'
import { LEGAL } from '../config/legal.js'

const UPDATED = '2 December 2026'

/**
 * The registered entity and the governing law, read from the legal
 * configuration. Nothing is published that has not been confirmed.
 */
const OPERATED_BY = LEGAL.legalName || 'the business that trades as CampusCreatives'
const REGISTERED_IN = LEGAL.registration || 'a business registered in India'
const JURISDICTION = LEGAL.jurisdiction || 'the jurisdiction where the business is registered'
const SUPPORT_DAYS = LEGAL.supportDays || 'the support period stated in your quotation'

const SECTIONS = [
  {
    heading: '1. Acceptance of these terms',
    paragraphs: [
      `These Terms and Conditions form an agreement between you and CampusCreatives, operated by ${OPERATED_BY}, ${REGISTERED_IN}. They apply to your use of campuscreatives.in and to any website, application or other work we provide to you.`,
      'By using this website or commissioning work from us, you accept these terms. If you do not accept them, please do not use the website.',
    ],
  },
  {
    heading: '2. Scope of services',
    paragraphs: [
      'We provide website development, e-commerce builds, CRM systems, HRM systems, custom software development, and SEO and digital services.',
      'The exact scope of any engagement is set out in the written quotation we provide and in any accompanying project agreement. If this website describes a service in a way that differs from your quotation, the quotation takes precedence.',
      'We may also propose work that falls outside the originally agreed scope. Any such work is quoted separately and is only undertaken once you have approved it.',
    ],
  },
  {
    heading: '3. Quotations, pricing and payment',
    list: [
      'All quotations are individual to a project and are valid for the period stated on the quote.',
      'A quotation becomes a contract when it is accepted in writing by you and we confirm acceptance.',
      'Payment terms, including any deposit, stage payments and final balance, are set out in the quotation.',
      'Prices are exclusive of third-party costs such as domain registration, hosting, payment gateway fees, premium themes, plugins, stock photography or advertising spend, unless the quotation expressly states otherwise.',
      'Late payment may result in work being paused, and in the application of any late payment charge stated in the quotation.',
    ],
    paragraphs: [
      'If a change in scope affects the cost, we will tell you in writing and agree a revised price before the additional work begins. We do not add charges retrospectively.',
    ],
  },
  {
    heading: '4. Your responsibilities',
    paragraphs: [
      'We can only deliver a good result if we have good inputs. During a project you agree to:',
    ],
    list: [
      'Provide accurate information about your business, products and services.',
      'Supply copy, images, logos and other materials, or tell us clearly that you would like us to prepare them.',
      'Designate one person who is authorised to give feedback and approve work, so decisions are not delayed.',
      'Respond to requests for feedback and approvals within a reasonable timeframe.',
      'Tell us promptly about any legal, regulatory or contractual requirements that affect the work.',
    ],
    note: 'Where content or approvals are outstanding, delivery dates may need to move. We will raise this with you as soon as it becomes a risk rather than letting it slip silently.',
  },
  {
    heading: '5. Intellectual property',
    paragraphs: [
      'On full payment, ownership of the deliverables we create for you, including design files, source code, and content written specifically for your project, transfers to you.',
      'We retain ownership of any pre-existing tools, libraries, generic code snippets, internal utilities and development techniques we bring to a project, and grant you a perpetual, non-exclusive licence to use them as embedded in the delivered work.',
      'Third-party elements such as stock photography, icon sets, premium themes, plugins, open-source libraries and fonts remain subject to their own licences. Where a licence requires attribution or restricts commercial use, we will tell you before including it.',
      'We may reference the project in our portfolio, show screenshots of the delivered work and describe the nature of the engagement, unless you ask us in writing not to. We will not disclose confidential information about your business.',
    ],
  },
  {
    heading: '6. Third-party services and accounts',
    paragraphs: [
      'Some parts of a project depend on third-party providers: hosting, domains, payment gateways, email delivery, analytics or social platforms. Their availability, pricing and terms are outside our control.',
      'Where we create accounts on your behalf, those accounts are registered in your name and you receive full credentials. You are responsible for their ongoing security, including renewing domains and maintaining payment details.',
      'Where an account remains open in our name for convenience, we will ask you to complete the transfer at handover.',
    ],
  },
  {
    heading: '7. Timelines and delivery',
    paragraphs: [
      'Timelines given in a quotation are estimates based on the scope and on the responsiveness we have agreed. They are not guarantees, and they move if the scope changes or if inputs and approvals are delayed.',
      'We will keep you informed of progress and raise any slippage as soon as we are aware of it, together with a revised date.',
    ],
  },
  {
    heading: '8. Support after launch',
    paragraphs: [
      `Unless your quotation includes a support arrangement, we will fix genuine defects in the delivered work that arise from the build, reported within ${SUPPORT_DAYS} of launch.`,
      'Support covers the correction of errors, not new features, new content, or work required because you or a third party has modified the site.',
      'We are always happy to quote for continued maintenance, updates and improvements.',
    ],
  },
  {
    heading: '9. Limitation of liability',
    paragraphs: [
      'We take care and use reasonable skill and care, but we do not warrant that a website will be entirely uninterrupted, error-free, or free of every defect.',
      'To the extent permitted by law, our total liability arising out of or in connection with a project is limited to the amount you paid us for that project in the twelve months preceding the claim giving rise to the liability.',
      'We are not liable for indirect or consequential loss, or for loss of profit, revenue, data or goodwill, arising from the use of a website or from the unavailability of a third-party service.',
      'Nothing in these terms limits liability for fraud, for death or personal injury caused by negligence, or for anything else that cannot lawfully be limited.',
    ],
  },
  {
    heading: '10. Termination',
    paragraphs: [
      'Either party may terminate a project in writing if the other has materially breached these terms and has not corrected the breach within fourteen days of being notified.',
      'If you terminate, you agree to pay for all work completed up to the point of termination, plus any non-cancellable third-party costs already incurred.',
      'On termination we will hand over the work completed to date, in the state it is in.',
    ],
  },
  {
    heading: '11. Governing law',
    paragraphs: [
      `These terms are governed by the laws of ${JURISDICTION}, and the courts of ${JURISDICTION} have exclusive jurisdiction over any dispute arising out of them, except that either party may seek injunctive relief in any competent court to protect its confidential information or intellectual property.`,
    ],
  },
  {
    heading: '12. Changes to these terms',
    paragraphs: [
      'We may update these terms from time to time. The version in force at the time your project is quoted and accepted is the version that applies to that project.',
    ],
  },
]

export default function TermsAndConditions() {
  useSeo({
    title: 'Terms and Conditions',
    description:
      'The terms that apply to your use of campuscreatives.in and to any website, application or design work CampusCreatives produces for you: scope, pricing, payment, ownership and liability.',
    canonical: '/terms-and-conditions',
    jsonLd: [
      breadcrumbSchema([
        { label: 'Home', to: '/' },
        { label: 'Terms and Conditions', to: '/terms-and-conditions' },
      ]),
    ],
  })

  return (
    <LegalPage
      title="Terms and Conditions"
      description="The terms that apply when you use this website and when you commission work from CampusCreatives."
      updated={UPDATED}
      sections={SECTIONS}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Terms and Conditions', to: '/terms-and-conditions' },
      ]}
    />
  )
}
