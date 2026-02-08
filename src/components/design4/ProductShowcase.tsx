
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
const products = [
{
  category: 'Consumer Electronics',
  image: 'bg-gray-200'
},
{
  category: 'Home & Garden',
  image: 'bg-gray-300'
},
{
  category: 'Industrial Machinery',
  image: 'bg-gray-200'
}];

export function ProductShowcase() {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Sourcing Capabilities
            </h2>
            <p className="text-gray-500 max-w-xl">
              From prototypes to mass production, we source across diverse
              categories.
            </p>
          </div>
          <a
            href="#"
            className="hidden md:flex items-center text-[#0EA5E9] font-medium hover:text-[#0284C7]">

            View all categories <ArrowUpRight size={16} className="ml-1" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) =>
          <motion.div
            key={product.category}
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
              delay: index * 0.1
            }}
            className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">

              <div
              className={`h-64 w-full ${product.image} flex items-center justify-center`}>

                {/* Placeholder for actual images */}
                <span className="text-gray-400 font-medium">Product Image</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-70 transition-opacity" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-xl font-bold text-white mb-1">
                  {product.category}
                </h3>
                <p className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                  Verified Manufacturers
                </p>
              </div>
            </motion.div>
          )}
        </div>

        <div className="mt-8 text-center md:hidden">
          <a
            href="#"
            className="inline-flex items-center text-[#0EA5E9] font-medium hover:text-[#0284C7]">

            View all categories <ArrowUpRight size={16} className="ml-1" />
          </a>
        </div>
      </div>
    </section>);

}