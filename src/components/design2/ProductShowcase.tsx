
import { motion } from 'framer-motion';
const products = [
{
  category: 'Electronics',
  name: 'Wireless Earbuds',
  moq: '500',
  height: 'h-64',
  color: 'from-blue-500 to-cyan-400'
},
{
  category: 'Home Goods',
  name: 'Ceramic Vase Set',
  moq: '200',
  height: 'h-80',
  color: 'from-stone-400 to-stone-300'
},
{
  category: 'Apparel',
  name: 'Performance Activewear',
  moq: '300',
  height: 'h-72',
  color: 'from-rose-400 to-orange-300'
},
{
  category: 'Electronics',
  name: 'Smart Watch',
  moq: '1000',
  height: 'h-72',
  color: 'from-indigo-500 to-purple-400'
},
{
  category: 'Home Goods',
  name: 'Bamboo Cutlery',
  moq: '1000',
  height: 'h-64',
  color: 'from-emerald-400 to-green-300'
},
{
  category: 'Apparel',
  name: 'Winter Parka',
  moq: '200',
  height: 'h-96',
  color: 'from-slate-600 to-slate-500'
},
{
  category: 'Accessories',
  name: 'Leather Tote',
  moq: '100',
  height: 'h-64',
  color: 'from-amber-600 to-yellow-500'
},
{
  category: 'Tech',
  name: 'Mechanical Keyboard',
  moq: '500',
  height: 'h-80',
  color: 'from-gray-800 to-gray-600'
}];

export function ProductShowcase() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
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
            className="text-3xl md:text-4xl font-bold text-[#0A1628] mb-4">

            Products We Source
          </motion.h2>
          <p className="text-gray-600">
            Diverse sourcing capabilities across multiple industries.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-4 gap-6 space-y-6">
          {products.map((product, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 50
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: index * 0.05
            }}
            whileHover={{
              y: -5
            }}
            className={`break-inside-avoid rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white group cursor-pointer`}>

              <div
              className={`w-full ${product.height} bg-gradient-to-br ${product.color} relative p-6 flex flex-col justify-end`}>

                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
                <div className="relative z-10">
                  <span className="inline-block px-2 py-1 bg-white/20 backdrop-blur-md rounded text-xs font-medium text-white mb-2">
                    {product.category}
                  </span>
                  <h3 className="text-white font-bold text-lg">
                    {product.name}
                  </h3>
                  <p className="text-white/80 text-sm mt-1">
                    MOQ: {product.moq} units
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}