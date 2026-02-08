
import { motion } from 'framer-motion';
const categories = [
{
  name: 'Electronics',
  height: 'h-64',
  color: 'bg-teal/10'
},
{
  name: 'Textiles',
  height: 'h-96',
  color: 'bg-navy-light'
},
{
  name: 'Home & Garden',
  height: 'h-72',
  color: 'bg-gray-200'
},
{
  name: 'Auto Parts',
  height: 'h-80',
  color: 'bg-teal/20'
},
{
  name: 'Packaging',
  height: 'h-64',
  color: 'bg-navy/5'
},
{
  name: 'Industrial',
  height: 'h-96',
  color: 'bg-teal/5'
},
{
  name: 'Consumer Goods',
  height: 'h-72',
  color: 'bg-navy-light/80'
},
{
  name: 'Building Materials',
  height: 'h-80',
  color: 'bg-gray-100'
}];

export function ProductShowcase() {
  return (
    <section className="w-full bg-white py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-teal font-bold tracking-[0.2em] uppercase text-sm block mb-2">
              Our Expertise
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-navy tracking-tight">
              Product Categories
            </h2>
          </div>
          <p className="text-gray-500 max-w-md text-right md:text-left">
            We have deep supply chain networks across major manufacturing
            sectors in China.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-4 gap-6 space-y-6">
          {categories.map((cat, index) =>
          <motion.div
            key={cat.name}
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
              delay: index * 0.1
            }}
            className={`break-inside-avoid relative group overflow-hidden rounded-lg ${cat.height} ${cat.color}`}>

              {/* Placeholder Content */}
              <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-40 transition-opacity duration-500">
                <span className="text-navy/20 font-black text-6xl rotate-[-15deg] select-none">
                  {cat.name.substring(0, 2)}
                </span>
              </div>

              {/* Label Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-navy/90 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-white font-bold text-lg">{cat.name}</h3>
                <div className="h-0.5 w-0 bg-teal mt-2 group-hover:w-12 transition-all duration-300" />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}