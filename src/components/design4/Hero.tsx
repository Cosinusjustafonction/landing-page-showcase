
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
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
            ease: 'easeOut'
          }}>

          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-[#0EA5E9] text-sm font-semibold tracking-wide mb-6">
            PREMIUM SOURCING PARTNER
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-navy-900 tracking-tight mb-6 leading-[1.1]">
            Simplifying Your Supply Chain
            <br />
            <span className="text-gray-400">from China to Doorstep</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-500 leading-relaxed">
            We handle sourcing, quality control, and logistics so you can focus
            on building your brand. Transparent, reliable, and fast.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <Button size="lg" withArrow>
              Get a Quote
            </Button>
            <Button variant="outline" size="lg">
              View Case Studies
            </Button>
          </div>
        </motion.div>

        {/* Abstract Line Illustration */}
        <div className="mt-20 relative h-48 md:h-64 w-full max-w-5xl mx-auto">
          <svg
            className="w-full h-full"
            viewBox="0 0 1000 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg">

            {/* Path 1: The Flow */}
            <motion.path
              d="M0 100 C 100 100, 200 100, 300 50 C 400 0, 500 200, 600 150 C 700 100, 800 100, 1000 100"
              stroke="#E2E8F0"
              strokeWidth="2"
              fill="none"
              initial={{
                pathLength: 0
              }}
              animate={{
                pathLength: 1
              }}
              transition={{
                duration: 2,
                ease: 'easeInOut'
              }} />


            {/* Path 2: The Active Connection (Teal) */}
            <motion.path
              d="M0 100 C 100 100, 200 100, 300 50 C 400 0, 500 200, 600 150 C 700 100, 800 100, 1000 100"
              stroke="#0EA5E9"
              strokeWidth="3"
              fill="none"
              strokeDasharray="10 20"
              initial={{
                pathLength: 0,
                opacity: 0
              }}
              animate={{
                pathLength: 1,
                opacity: 1
              }}
              transition={{
                duration: 2.5,
                delay: 0.5,
                ease: 'easeInOut'
              }} />


            {/* Nodes */}
            <motion.circle
              cx="0"
              cy="100"
              r="4"
              fill="#0A1628"
              initial={{
                scale: 0
              }}
              animate={{
                scale: 1
              }}
              transition={{
                delay: 0.2
              }} />

            <motion.circle
              cx="300"
              cy="50"
              r="4"
              fill="#0A1628"
              initial={{
                scale: 0
              }}
              animate={{
                scale: 1
              }}
              transition={{
                delay: 0.8
              }} />

            <motion.circle
              cx="600"
              cy="150"
              r="4"
              fill="#0A1628"
              initial={{
                scale: 0
              }}
              animate={{
                scale: 1
              }}
              transition={{
                delay: 1.4
              }} />

            <motion.circle
              cx="1000"
              cy="100"
              r="4"
              fill="#0EA5E9"
              initial={{
                scale: 0
              }}
              animate={{
                scale: 1
              }}
              transition={{
                delay: 2.0
              }} />


            {/* Floating Elements */}
            <motion.rect
              x="280"
              y="30"
              width="40"
              height="40"
              rx="8"
              fill="white"
              stroke="#0A1628"
              strokeWidth="2"
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 1,
                duration: 0.5
              }} />

            <motion.rect
              x="580"
              y="130"
              width="40"
              height="40"
              rx="8"
              fill="white"
              stroke="#0A1628"
              strokeWidth="2"
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 1.6,
                duration: 0.5
              }} />

          </svg>

          {/* Gradient Overlay for fade effect at edges */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-white pointer-events-none" />
        </div>
      </div>
    </section>);

}