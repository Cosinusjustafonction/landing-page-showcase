
import { motion } from 'framer-motion';
const brands = [
{
  name: 'TechCorp',
  font: 'font-mono'
},
{
  name: 'ModaStyle',
  font: 'font-serif italic'
},
{
  name: 'HomeBase',
  font: 'font-sans font-black'
},
{
  name: 'ElectraGoods',
  font: 'font-mono uppercase tracking-widest'
},
{
  name: 'PackRight',
  font: 'font-sans font-bold'
},
{
  name: 'GlobalTrade',
  font: 'font-serif'
}];

export function LogoStrip() {
  return (
    <section className="py-12 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">
          Trusted by 500+ Brands Worldwide
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand, index) =>
          <motion.div
            key={brand.name}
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
              delay: index * 0.1,
              duration: 0.5
            }}
            className={`text-xl md:text-2xl text-[#0A1628] ${brand.font}`}>

              {brand.name}
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}