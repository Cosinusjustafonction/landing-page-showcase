
import { motion } from 'framer-motion';
const brands = [
'Acme Corp',
'GlobalTech',
'Nebula',
'Vertex',
'Horizon',
'Ascend'];

export function SocialProof() {
  return (
    <section className="py-12 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-8">
          Trusted by 500+ Brands Worldwide
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale">
          {brands.map((brand, index) =>
          <motion.div
            key={brand}
            initial={{
              opacity: 0
            }}
            whileInView={{
              opacity: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: index * 0.1
            }}
            className="text-xl md:text-2xl font-bold text-gray-800 font-sans">

              {brand}
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}