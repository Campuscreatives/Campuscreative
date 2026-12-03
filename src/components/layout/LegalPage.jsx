import PageHero from './PageHero.jsx'
import PageTransition from './PageTransition.jsx'
import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import Reveal from '../ui/Reveal.jsx'
import { SITE } from '../../config/site.js'
import { LEGAL_PENDING } from '../../config/legal.js'
import { mailtoLink } from '../../lib/links.js'

/**
 * Shared layout for the legal documents.
 *
 * `sections` is an array of { heading, paragraphs?, list?, note? }.
 */
export default function LegalPage({ title, description, updated, sections, breadcrumbs }) {
  const pending = LEGAL_PENDING

  return (
    <PageTransition>
      <PageHero eyebrow="Legal" title={title} description={description} breadcrumbs={breadcrumbs} />

      <Section tone="white" padding="md">
        <Container size="prose">
          {pending.length ? (
            <Reveal>
              <div className="rounded-card border border-warning/30 bg-warning/[0.06] p-5">
                <h2 className="font-display text-[1.0625rem] font-bold text-ink">
                  Still to be confirmed
                </h2>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-soft">
                  This document is prepared for CampusCreatives and is not legal advice. A few
                  details still have to be confirmed by the business before the document can be
                  relied on, and they are listed below rather than filled in with a guess.
                </p>

                <ul className="mt-4 space-y-3">
                  {pending.map((item) => (
                    <li
                      key={item.field}
                      className="rounded-lg border border-line bg-white px-4 py-3"
                    >
                      <p className="font-display text-[0.875rem] font-semibold text-ink">
                        {item.field}
                      </p>
                      <p className="mt-1 text-[0.8125rem] leading-relaxed text-ink-soft">
                        {item.note}
                      </p>
                      <p className="mt-1.5 text-[0.75rem] text-ink-faint">
                        Appears in: {item.usedIn}
                      </p>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-[0.8125rem] leading-relaxed text-ink-faint">
                  A qualified adviser should review this document before your business relies on
                  it.
                </p>
              </div>
            </Reveal>
          ) : null}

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
