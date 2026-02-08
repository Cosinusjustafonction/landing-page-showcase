import { Link } from 'react-router-dom'
import { Hero } from '../components/design3/Hero'
import { SocialProof } from '../components/design3/SocialProof'
import { Features } from '../components/design3/Features'
import { HowItWorks } from '../components/design3/HowItWorks'
import { ProductShowcase } from '../components/design3/ProductShowcase'
import { CTABlock } from '../components/design3/CTABlock'
import { Footer } from '../components/design3/Footer'

export function Design3() {
  return (
    <main className="w-full min-h-screen bg-navy text-gray-900 font-sans selection:bg-teal selection:text-navy">
      <Link
        to="/"
        className="fixed top-4 left-4 z-50 px-4 py-2 bg-white/10 backdrop-blur-md text-white text-sm rounded-full hover:bg-white/20 transition"
      >
        ← Back to Showcase
      </Link>
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <ProductShowcase />
      <CTABlock />
      <Footer />
    </main>
  )
}
