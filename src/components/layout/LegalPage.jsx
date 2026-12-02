import PageHero from './PageHero.jsx'
import PageTransition from './PageTransition.jsx'
import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import Reveal from '../ui/Reveal.jsx'
import { SITE } from '../../config/site.js'
import { mailtoLink } from '../../lib/links.js'

/**
 * Shared layout for the legal documents.
 *
 * `sections` is an array of { heading, paragraphs?, list?, note? }.
 */
export default function LegalPage({ title, description, updated, sections, breadcrumbs }) {
  return (
    <PageTransition>
      <PageHero eyebrow="Legal" title={title} description={description} breadcrumbs={breadcrumbs} />

      <Section tone="white" padding="md">
        <Container size="prose">
          <Reveal>
            <div className="flex items-start gap-3 rounded-card border border-brand-100 bg-brand-50 p-5">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-600 text-[0.6875rem] font-bold text-white">
                i
              </span>
              <p className="text-[0.875rem] leading-relaxed text-brand-900/85">
                <strong className="font-semibold text-brand-900">
                  Template notice.
                </strong>{' '}
                This document is a starting point prepared for CampusCreatives, not legal
                advice. Replace every bracketed placeholder with your own details, and have a
                qualified adviser review it before your business relies on it.
              </p>
            </div>
          </Reveal>

          {sections.map((section, index) => (
            <Reveal key={section.heading} delay={0.04} className="mt-10 first:mt-8">
              <section>
                <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                  {section.heading}
                </h2>

                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="mt-4 leading-relaxed text-ink-soft">
                    {paragraph}
                  </p>
                ))}

                {section.list ? (
                  <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-ink-soft">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}

                {section.note ? (
                  <p className="mt-4 rounded-lg bg-canvas px-4 py-3 text-[0.875rem] leading-relaxed text-ink-soft">
                    {section.note}
                  </p>
                ) : null}
              </section>
            </Reveal>
          ))}

          <Reveal delay={0.05} className="mt-12 border-t border-line pt-8">
            <h2 className="font-display text-lg font-bold text-ink">Questions about this document</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              If anything here is unclear, or you would like a copy of the information we hold
              about you, email us at{' '}
              <a
                href={mailtoLink('Privacy and legal enquiry')}
                className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-900"
              >
                {SITE.email}
              </a>{' '}
              and we will respond promptly.
            </p>
            {updated ? (
              <p className="mt-6 text-[0.875rem] text-ink-faint">Last updated: {updated}</p>
            ) : null}
          </Reveal>
        </Container>
      </Section>
    </PageTransition>
  )
}
