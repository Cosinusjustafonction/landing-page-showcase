
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { ArrowRight, Globe, Package, Ship } from 'lucide-react';
export function HeroSection() {
  return (
    <div className="relative min-h-screen w-full bg-[#0A1628] overflow-hidden">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-[#0D9488] rounded-lg flex items-center justify-center">
              <Ship className="text-white h-5 w-5" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">
              SourceFlow
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-gray-300 text-sm font-medium">
            <a href="#" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Process
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Case Studies
            </a>
            <Button
              variant="primary"
              size="sm"
              className="bg-[#0D9488] hover:bg-[#0F766E] text-white border-none">

              Get Started
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 min-h-screen flex flex-col lg:flex-row items-center">
        {/* Left Content */}
        <motion.div
          initial={{
            opacity: 0,
            x: -30
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          transition={{
            duration: 0.8,
            ease: 'easeOut'
          }}
          className="flex-1 z-10 lg:pr-12">

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D9488]/10 border border-[#0D9488]/20 text-[#0D9488] text-sm font-medium mb-6">
            <Globe className="h-4 w-4" />
            <span>Global Sourcing Partner</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Simplifying Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0D9488] to-[#2DD4BF]">
              Supply Chain
            </span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
            From factory selection to doorstep delivery. We handle the
            complexities of manufacturing in China so you can focus on growing
            your brand.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-[#0D9488] hover:bg-[#0F766E] text-white border-none">

              Get a Free Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-gray-700 text-white hover:bg-white/5 hover:text-white">

              View Our Process
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-8 text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#0D9488]" />
              <span>Verified Factories</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#0D9488]" />
              <span>Quality Guaranteed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#0D9488]" />
              <span>End-to-End Logistics</span>
            </div>
          </div>
        </motion.div>

        {/* Right Content - Abstract CSS Container */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 1,
            delay: 0.2
          }}
          className="flex-1 w-full h-[500px] relative mt-12 lg:mt-0 flex items-center justify-center perspective-1000">

          {/* Abstract Container Shape */}
          <div className="relative w-80 h-80 md:w-96 md:h-96 preserve-3d animate-float">
            {/* Main Box Face */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#112240] to-[#0A1628] border border-[#0D9488]/30 rounded-xl transform rotate-y-12 rotate-x-12 shadow-2xl shadow-[#0D9488]/20 backdrop-blur-sm z-20 overflow-hidden">
              {/* Container Ribs */}
              <div className="absolute inset-0 flex flex-col justify-between py-8 opacity-20">
                {[...Array(6)].map((_, i) =>
                <div key={i} className="h-2 w-full bg-[#0D9488]" />
                )}
              </div>
              {/* Logo/Mark on Container */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-24 w-24 border-4 border-[#0D9488]/40 rounded-full flex items-center justify-center">
                  <Package className="h-12 w-12 text-[#0D9488]" />
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="absolute -top-12 -right-12 w-32 h-32 bg-[#0D9488]/10 border border-[#0D9488]/30 rounded-lg backdrop-blur-md z-10" />

            <motion.div
              animate={{
                y: [0, 30, 0],
                rotate: [0, -10, 0]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1
              }}
              className="absolute -bottom-8 -left-12 w-40 h-40 bg-[#1F2937]/50 border border-gray-700 rounded-full backdrop-blur-md z-0" />


            {/* Geometric Accents */}
            <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-[#0D9488]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 -z-10" />
          </div>
        </motion.div>
      </div>
    </div>);

}