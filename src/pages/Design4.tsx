import { Link } from 'react-router-dom'
import { Navbar } from '../components/design4/Navbar'
import { Hero } from '../components/design4/Hero'
import { SocialProof } from '../components/design4/SocialProof'
import { Features } from '../components/design4/Features'
import { HowItWorks } from '../components/design4/HowItWorks'
import { ProductShowcase } from '../components/design4/ProductShowcase'
import { CTASection } from '../components/design4/CTASection'
import { Footer } from '../components/design4/Footer'

export function Design4() {
  return (
    <div className="min-h-screen bg-white">
      <Link
        to="/"
        className="fixed top-4 left-4 z-50 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm rounded-full transition"
      >
        ← Back to Showcase
      </Link>
      <Navbar />
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <ProductShowcase />
      <CTASection />
      <Footer />
    </div>
  )
}
