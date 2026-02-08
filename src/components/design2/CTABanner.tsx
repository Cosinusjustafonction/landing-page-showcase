
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { ArrowRight } from 'lucide-react';
export function CTABanner() {
  return (
    <section className="py-24 bg-[#0A1628]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">

          Ready to Manufacture Your <br /> Next Product?
        </motion.h2>

        <motion.p
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: 0.1
          }}
          className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">

          Get a free sourcing consultation and quote within 24 hours. No
          commitment required.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          whileInView={{
            opacity: 1,
            scale: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: 0.2
          }}>

          <Button
            size="lg"
            className="bg-[#0D9488] hover:bg-[#0F766E] text-white border-none px-8 py-6 text-lg rounded-full shadow-lg shadow-[#0D9488]/20">

            Get Your Free Quote
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>);

}