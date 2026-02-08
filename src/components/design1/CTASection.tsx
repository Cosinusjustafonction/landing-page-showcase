
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
export function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Dark Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 to-black z-0" />

      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          whileInView={{
            opacity: 1,
            scale: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.8
          }}
          className="max-w-4xl mx-auto">

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Streamline Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric to-teal-400">
              Supply Chain?
            </span>
          </h2>

          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Get a free consultation and quote within 24 hours. No hidden fees,
            just transparent sourcing.
          </p>

          <motion.button
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            className="relative group inline-flex items-center gap-3 px-10 py-5 bg-electric text-navy-900 text-lg font-bold rounded-full overflow-hidden">

            {/* Button Glow Animation */}
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <div className="absolute inset-0 rounded-full ring-4 ring-electric/30 animate-pulse" />

            <span className="relative z-10">Get Started Today</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <p className="mt-6 text-sm text-gray-500">
            No credit card required for consultation
          </p>
        </motion.div>
      </div>
    </section>);

}