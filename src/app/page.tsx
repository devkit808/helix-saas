import Hero from '@/components/home/Hero'
import StatsTicker from '@/components/home/StatsTicker'
import HowItWorks from '@/components/home/HowItWorks'
import FeatureGrid from '@/components/home/FeatureGrid'
import PaymentMethods from '@/components/home/PaymentMethods'
import Testimonials from '@/components/home/Testimonials'
import Pricing from '@/components/home/Pricing'
import CTA from '@/components/home/CTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsTicker />
      <HowItWorks />
      <div className="h-divider max-w-7xl mx-auto" />
      <FeatureGrid />
      <div className="h-divider max-w-7xl mx-auto" />
      <PaymentMethods />
      <div className="h-divider max-w-7xl mx-auto" />
      <Testimonials />
      <div className="h-divider max-w-7xl mx-auto" />
      <Pricing />
      <CTA />
    </>
  )
}
