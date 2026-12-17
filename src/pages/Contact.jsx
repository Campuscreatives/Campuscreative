import { useState, useEffect } from 'react'
import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react'
import PageHero from '../components/layout/PageHero.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import ContactForm from '../components/forms/ContactForm.jsx'
import Button from '../components/ui/Button.jsx'
import ContactBackdrop from '../components/visual/ContactBackdrop.jsx'
import { getTier } from '../three/capability.js'
import { InstagramIcon, WhatsAppIcon } from '../components/shared/BrandIcons.jsx'
import { SITE } from '../config/site.js'
import { mailtoLink, whatsappLink } from '../lib/links.js'
import { useSeo } from '../hooks/useSeo.js'
import { breadcrumbSchema } from '../config/seo.js'

const CHANNELS = [
  {
    icon: WhatsAppIcon,
    label: 'WhatsApp',
    value: SITE.whatsappDisplay,
    href: whatsappLink('Hi CampusCreatives, I would like to discuss a website project.'),
    note: 'Usually the quickest reply, often the same day.',
    external: true,
  },
  {
    icon: Mail,
    label: 'Email',
    value: SITE.email,
    href: mailtoLink(),
    note: 'For detailed briefs, quotes and documents.',
    external: false,
  },
  {
    icon: InstagramIcon,
    label: 'Instagram',
    value: '@campus_creatives_',
    href: SITE.instagram,
    note: 'Recent work, design notes and updates.',
    external: true,
  },
]

export default function Contact() {
  useSeo({
    title: 'Contact',
    description:
      'Get in touch with CampusCreatives about your project. Send an enquiry, message us on WhatsApp, email info@campuscreatives.in or reach us on Instagram. We work with clients across India and worldwide.',
    canonical: '/contact',
    jsonLd: [
      breadcrumbSchema([
        { label: 'Home', to: '/' },
        { label: 'Contact', to: '/contact' },
      ]),
    ],
  })

  // Start false (matches SSR output) then enable on client after hydration.
  // Avoids React #418 hydration mismatch caused by getTier() returning 'none' on server.
  const [live, setLive] = useState(false)
  useEffect(() => { setLive(getTier() !== 'none') }, [])

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Contact', to: '/contact' },
  ]

  return (
    <PageTransition>
      <PageHero
        eyebrow="Contact"
        title="Have a Project in Mind?"
        description="Tell us a little about what you need. We will review your requirements and get back to you, usually within one working day."
        breadcrumbs={breadcrumbs}
        backdrop={live ? <ContactBackdrop /> : undefined}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={CHANNELS[0].href} size="lg" variant="onDark">
            <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
            Message on WhatsApp
          </Button>
          <Button href={CHANNELS[1].href} size="lg" variant="onDarkOutline">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email us
          </Button>
        </div>
      </PageHero>

      <Section tone="canvas" padding="md">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* ---- Form ---- */}
            <div className="lg:col-span-7">
              <Reveal className="form-depth">
                <ContactForm />
              </Reveal>
            </div>

            {/* ---- Direct channels ---- */}
            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <h2 className="font-display text-xl font-bold text-ink">Reach us directly</h2>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                  Prefer not to fill in a form? Any of these reach the same person, and all of
                  them are read by us.
                </p>

                <div className="mt-6 space-y-3">
                  {CHANNELS.map((channel) => (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noreferrer noopener' : undefined}
                      className="group flex items-start gap-4 rounded-card border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white">
                        <channel.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
                          {channel.label}
                        </span>
                        <span className="mt-0.5 block break-all font-display text-[0.9375rem] font-bold text-ink transition-colors group-hover:text-brand-700">
                          {channel.value}
                        </span>
                        <span className="mt-1 block text-[0.8125rem] text-ink-soft">
                          {channel.note}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.14} className="mt-6">
                <div className="rounded-card border border-line bg-white p-6">
                  <h3 className="font-display text-[1.0625rem] font-bold text-ink">
                    Working hours
                  </h3>
                  <ul className="mt-4 space-y-3 text-[0.9375rem] text-ink-soft">
                    <li className="flex items-center gap-3">
                      <Clock className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                      Monday – Saturday, 10:00 – 19:00 IST
                    </li>
                    <li className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                      Replies within one working day
                    </li>
                    <li className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                      Working remotely with clients across India and worldwide
                    </li>
                    <li className="flex items-center gap-3">
                      <InstagramIcon className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                      Messages on Instagram are checked too
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.18} className="mt-6">
                <div className="rounded-card border border-brand-100 bg-brand-50 p-6">
                  <h3 className="font-display text-[1.0625rem] font-bold text-brand-900">
                    What to include in your message
                  </h3>
                  <ul className="mt-3 space-y-2 text-[0.9375rem] leading-relaxed text-brand-900/80">
                    <li>· What your business does and who your customers are</li>
                    <li>· Which country or market you are in</li>
                    <li>· What you want the website or system to achieve</li>
                    <li>· Any pages, features or modules you already know you need</li>
                    <li>· Your timeline, if you have one</li>
                    <li>· Your budget range, if you are comfortable sharing it</li>
                  </ul>
                  <p className="mt-4 text-[0.8125rem] text-brand-900/65">
                    None of that is mandatory. A couple of sentences is enough for us to start a
                    useful conversation, wherever you are in the world.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>
    </PageTransition>
  )
}
