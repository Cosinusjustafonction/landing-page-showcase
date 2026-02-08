
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
export function CTABlock() {
  return (
    <section className="w-full bg-navy py-24 md:py-32 px-6 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute -top-1/2 -right-1/2 w-[1000px] h-[1000px] rounded-full border-[100px] border-teal/20" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.8
          }}>

          <span className="block text-gray-400 text-xl md:text-2xl font-medium mb-2">
            Ready to
          </span>
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-none mb-12">
            MANUFACTURE?
          </h2>

          <motion.button
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            className="bg-teal text-navy font-bold rounded-full px-12 py-5 text-xl md:text-2xl inline-flex items-center gap-3 shadow-[0_0_30px_rgba(20,184,166,0.3)] hover:shadow-[0_0_50px_rgba(20,184,166,0.5)] transition-shadow duration-300">

            Start Your Project
            <ArrowRight className="w-6 h-6" />
          </motion.button>
        </motion.div>
      </div>
    </section>);

}