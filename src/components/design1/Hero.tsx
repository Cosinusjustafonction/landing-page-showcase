import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SupplyChainSVG } from './SupplyChainSVG';
export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return (
    <section
      ref={ref}
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-teal-900 flex items-center pt-20">

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-teal-800/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            style={{
              y,
              opacity
            }}
            className="flex flex-col space-y-8 max-w-2xl">

            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.6
              }}>

              <span className="inline-block py-1 px-3 rounded-full bg-electric/10 border border-electric/20 text-electric text-sm font-medium mb-4">
                Premium Sourcing Partner
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Simplifying Your Supply Chain from{' '}
                <span className="text-electric">China</span> to Doorstep
              </h1>
            </motion.div>

            <motion.p
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.6,
                delay: 0.2
              }}
              className="text-lg md:text-xl text-gray-300 leading-relaxed">

              We handle sourcing, quality control, logistics, and customs so you
              can focus on growing your business. End-to-end transparency
              powered by technology.
            </motion.p>

            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.6,
                delay: 0.4
              }}
              className="flex flex-col sm:flex-row gap-4">

              <button className="btn-glow px-8 py-4 bg-electric text-navy-900 font-bold rounded-lg flex items-center justify-center gap-2 group">
                Get a Quote
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-medium rounded-lg hover:bg-white/10 transition-colors backdrop-blur-sm">
                View Case Studies
              </button>
            </motion.div>
          </motion.div>

          {/* Right Content - SVG Illustration */}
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
              duration: 0.8,
              delay: 0.2
            }}
            className="relative h-[400px] md:h-[500px] lg:h-[600px] w-full">

            <SupplyChainSVG />
          </motion.div>
        </div>
      </div>
    </section>);

}