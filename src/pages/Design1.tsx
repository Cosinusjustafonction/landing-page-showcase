import { Link } from 'react-router-dom'
import { Hero } from '../components/design1/Hero'
import { SocialProof } from '../components/design1/SocialProof'
import { Features } from '../components/design1/Features'
import { Timeline } from '../components/design1/Timeline'
import { ProductCarousel } from '../components/design1/ProductCarousel'
import { CTASection } from '../components/design1/CTASection'
import { Footer } from '../components/design1/Footer'

export function Design1() {
  return (
    <div className="min-h-screen bg-navy-900 text-white selection:bg-electric selection:text-navy-900">
      <Link
        to="/"
        className="fixed top-4 left-4 z-50 px-4 py-2 bg-white/10 backdrop-blur-md text-white text-sm rounded-full hover:bg-white/20 transition"
      >
        ← Back to Showcase
      </Link>
      <Hero />
      <SocialProof />
      <Features />
      <Timeline />
      <ProductCarousel />
      <CTASection />
      <Footer />
    </div>
  )
}
