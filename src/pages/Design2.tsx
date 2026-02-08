import { Link } from 'react-router-dom'
import { HeroSection } from '../components/design2/HeroSection'
import { LogoStrip } from '../components/design2/LogoStrip'
import { FeaturesSection } from '../components/design2/FeaturesSection'
import { HowItWorks } from '../components/design2/HowItWorks'
import { ProductShowcase } from '../components/design2/ProductShowcase'
import { CTABanner } from '../components/design2/CTABanner'
import { Footer } from '../components/design2/Footer'

export function Design2() {
  return (
    <div className="min-h-screen w-full font-sans bg-white">
      <Link
        to="/"
        className="fixed top-4 left-4 z-50 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm rounded-full transition"
      >
        ← Back to Showcase
      </Link>
      <HeroSection />
      <LogoStrip />
      <FeaturesSection />
      <HowItWorks />
      <ProductShowcase />
      <CTABanner />
      <Footer />
    </div>
  )
}
