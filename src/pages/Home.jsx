import Hero from '../components/sections/Hero.jsx'
import ScrollStory from '../components/sections/ScrollStory.jsx'
import Intro from '../components/sections/Intro.jsx'
import ServicesShowcase from '../components/sections/ServicesShowcase.jsx'
import SoftwareProducts from '../components/sections/SoftwareProducts.jsx'
import WorkShowcase from '../components/sections/WorkShowcase.jsx'
import Process from '../components/sections/Process.jsx'
import GlobalCoverage from '../components/sections/GlobalCoverage.jsx'
import WhyUs from '../components/sections/WhyUs.jsx'
import TechStack from '../components/sections/TechStack.jsx'
import Commitment from '../components/sections/Commitment.jsx'
import BlogPreview from '../components/sections/BlogPreview.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { SITE } from '../config/site.js'

export default function Home() {
  useSeo({
    title: 'CampusCreatives | Website and Custom Software Development in Coimbatore',
    description:
      'CampusCreatives builds websites, online stores, CRM and HRM systems and custom software for businesses, startups and individuals. Based in Coimbatore, working with clients across India and worldwide.',
    canonical: '/',
  })

  return (
    <PageTransition>
      <Hero />
      <ScrollStory />
      <Intro />
      <ServicesShowcase />
      <SoftwareProducts />
      <WorkShowcase />
      <Process />
      <GlobalCoverage />
      <WhyUs />
      <TechStack />
      <Commitment />
      <BlogPreview />
      <CTABand
        description={`Tell us what you are planning and we will give you an honest view of what it takes, how long it takes and what it costs. Write to ${SITE.email} or message us on WhatsApp.`}
      />
    </PageTransition>
  )
}
