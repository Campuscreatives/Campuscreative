import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { FOOTER_NAV, LEGAL_NAV, SITE } from '../../config/site.js'
import { services } from '../../data/services.js'
import Container from '../ui/Container.jsx'
import { LogoMark } from '../shared/Logo.jsx'
import Wordmark, { BrandDescriptor } from '../../brand/Wordmark.jsx'
import { InstagramIcon, WhatsAppIcon } from '../shared/BrandIcons.jsx'

const WHATSAPP_LINK = `https://wa.me/${SITE.whatsapp}`

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-brand-900 text-brand-100">
      {/* Subtle grid texture so the dark block is not flat */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-brand-700/40 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          {/* ---- Brand ---- */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <LogoMark className="h-11 w-11" />
              <Wordmark tone="light" size="md" />
            </div>

            <BrandDescriptor tone="light" className="mt-4 block" />

            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-brand-100/75">
              We help individuals, startups, shops and businesses build a credible online
              presence. Modern, responsive websites designed to turn visitors into
              enquiries.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="CampusCreatives on Instagram"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-brand-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400 hover:bg-white/10 hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Chat with CampusCreatives on WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-brand-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400 hover:bg-white/10 hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label="Email CampusCreatives"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-brand-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400 hover:bg-white/10 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* ---- Quick navigation ---- */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold tracking-[0.1em] text-white uppercase">
              Quick links
            </h2>
            <ul className="mt-5 space-y-3">
              {FOOTER_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[0.9375rem] text-brand-100/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ---- Services ---- */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold tracking-[0.1em] text-white uppercase">
              Services
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-[0.9375rem] text-brand-100/75 transition-colors hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ---- Contact ---- */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold tracking-[0.1em] text-white uppercase">
              Get in touch
            </h2>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="group flex items-start gap-3 text-[0.9375rem] text-brand-100/80 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <span className="break-all">{SITE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-start gap-3 text-[0.9375rem] text-brand-100/80 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <span>
                    {SITE.whatsappDisplay}
                    <ArrowUpRight
                      className="ml-1 inline h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-[0.9375rem] text-brand-100/80">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                <span>Mon – Sat, 10:00 – 19:00 IST</span>
              </li>
              <li className="flex items-start gap-3 text-[0.9375rem] text-brand-100/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                <span>Based in Coimbatore, Tamil Nadu. Working with clients across India and worldwide.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ---- Bottom bar ---- */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.8125rem] text-brand-100/60">
            © {year} {SITE.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {LEGAL_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-[0.8125rem] text-brand-100/60 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer noopener"
              className="text-[0.8125rem] text-brand-100/60 transition-colors hover:text-white"
            >
              Instagram
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
