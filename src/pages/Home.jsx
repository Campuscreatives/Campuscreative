import Hero from '../components/sections/Hero.jsx'
import Intro from '../components/sections/Intro.jsx'
import ServicesOverview from '../components/sections/ServicesOverview.jsx'
import FeaturedWork from '../components/sections/FeaturedWork.jsx'
import WhyUs from '../components/sections/WhyUs.jsx'
import Process from '../components/sections/Process.jsx'
import Commitment from '../components/sections/Commitment.jsx'
import BlogPreview from '../components/sections/BlogPreview.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { SITE } from '../config/site.js'

export default function Home() {
  useSeo({
    title: 'CampusCreatives — Modern Websites for Growing Businesses',
    description:
      'CampusCreatives builds modern, responsive and SEO-friendly websites for individuals, startups, shops and businesses. MERN Stack development with a business-first approach.',
    canonical: '/',
  })

  return (
    <PageTransition>
      <Hero />
      <Intro />
      <ServicesOverview />
      <FeaturedWork />
      <WhyUs />
      <Process />
      <Commitment />
      <BlogPreview />
      <CTABand
        description={`Tell us about your project and we will give you an honest view of what it takes — scope, timeline and cost — before you commit to anything. Write to ${SITE.email} or message us on WhatsApp.`}
      />
    </PageTransition>
  )
}
