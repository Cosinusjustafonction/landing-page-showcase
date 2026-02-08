import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function Home() {
  const designs = [
    {
      id: 1,
      name: 'Design 1',
      description: 'Modern dark theme with electric accents, timeline, and product carousel',
      preview: '/design-1',
      colors: ['Navy', 'Electric'],
      features: ['Timeline', 'Carousel', 'Social Proof']
    },
    {
      id: 2,
      name: 'Design 2',
      description: 'Clean white design with logo strip and modern hero section',
      preview: '/design-2',
      colors: ['White', 'Accent'],
      features: ['Logo Strip', 'How It Works', 'Showcase']
    },
    {
      id: 3,
      name: 'Design 3',
      description: 'Navy and teal theme with sleek CTA block and professional layout',
      preview: '/design-3',
      colors: ['Navy', 'Teal'],
      features: ['CTA Block', 'How It Works', 'Social Proof']
    },
    {
      id: 4,
      name: 'Design 4',
      description: 'Modern white theme with sky blue accents, navbar and clean illustrations',
      preview: '/design-4',
      colors: ['White', 'Sky Blue'],
      features: ['Navbar', 'Illustrations', 'CTA Section']
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Header */}
      <header className="border-b border-gray-700 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold">Landing Page Showcase</h1>
          <p className="text-gray-400 mt-1">Choose your preferred UI design</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Intro Section */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Four Stunning Landing Page Designs
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Explore our four unique landing page examples. Each design showcases different styles, layouts, and components. Select the one that best matches your vision.
          </p>
        </div>

        {/* Design Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {designs.map((design) => (
            <div
              key={design.id}
              className="group relative overflow-hidden rounded-xl bg-gray-800/50 backdrop-blur border border-gray-700 hover:border-gray-600 transition-all hover:shadow-2xl hover:shadow-blue-500/20"
            >
              {/* Card Content */}
              <div className="p-6 flex flex-col h-full">
                {/* Badge */}
                <div className="inline-flex w-fit mb-4">
                  <span className="px-3 py-1 text-sm font-semibold text-blue-400 bg-blue-500/10 rounded-full border border-blue-500/20">
                    Design {design.id}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl font-bold mb-2">{design.name}</h3>
                <p className="text-gray-400 mb-6 flex-grow">{design.description}</p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-300 mb-3">Features</h4>
                  <div className="flex flex-wrap gap-2">
                    {design.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 text-xs bg-gray-700/50 text-gray-300 rounded border border-gray-600"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Colors */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Color Scheme</h4>
                  <div className="flex gap-2">
                    {design.colors.map((color) => (
                      <div
                        key={color}
                        className="flex-1 h-8 rounded-lg border border-gray-600"
                        title={color}
                      />
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  to={design.preview}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-lg font-semibold transition-all group/btn"
                >
                  View Design
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-purple-600/0 to-blue-600/0 group-hover:from-blue-600/10 group-hover:via-purple-600/10 group-hover:to-blue-600/10 transition-colors pointer-events-none" />
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-gray-800/30 border border-gray-700 rounded-xl p-8 mb-12">
          <h3 className="text-2xl font-bold mb-6">How to Use This Showcase</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="w-12 h-12 bg-blue-500/20 border border-blue-500/50 rounded-lg flex items-center justify-center mb-4">
                <span className="text-blue-400 font-bold text-lg">1</span>
              </div>
              <h4 className="font-semibold mb-2">Browse Designs</h4>
              <p className="text-gray-400">Click on any design card above to view the full landing page</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-blue-500/20 border border-blue-500/50 rounded-lg flex items-center justify-center mb-4">
                <span className="text-blue-400 font-bold text-lg">2</span>
              </div>
              <h4 className="font-semibold mb-2">Explore Components</h4>
              <p className="text-gray-400">Interact with all sections and see how each design works</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-blue-500/20 border border-blue-500/50 rounded-lg flex items-center justify-center mb-4">
                <span className="text-blue-400 font-bold text-lg">3</span>
              </div>
              <h4 className="font-semibold mb-2">Choose & Customize</h4>
              <p className="text-gray-400">Select your preferred design and we'll customize it for you</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-700 bg-gray-900/50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <p className="text-gray-400">Landing Page Showcase</p>
            <p className="text-gray-500 text-sm">© 2024. All designs are customizable.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
