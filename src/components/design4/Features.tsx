
import { motion } from 'framer-motion';
import { Search, ShieldCheck, Truck, BarChart3 } from 'lucide-react';
const features = [
{
  icon: Search,
  title: 'Strategic Sourcing',
  description:
  'We identify the top 1% of factories that match your quality standards and price targets.'
},
{
  icon: ShieldCheck,
  title: 'Quality Control',
  description:
  'Rigorous on-site inspections at every stage of production to ensure zero defects.'
},
{
  icon: Truck,
  title: 'Global Logistics',
  description:
  'End-to-end shipping solutions including customs clearance and last-mile delivery.'
},
{
  icon: BarChart3,
  title: 'Supply Chain Analytics',
  description:
  'Real-time tracking and data insights to optimize your inventory and lead times.'
}];

export function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
            Everything you need to scale production.
          </h2>
          <p className="text-xl text-gray-500">
            We replace fragmented supply chains with a single, cohesive
            platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-gray-100">
          {features.map((feature, index) =>
          <motion.div
            key={feature.title}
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
            className="p-10 border-r border-b border-gray-100 hover:bg-gray-50 transition-colors duration-300 group">

              <div className="h-12 w-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#0EA5E9] mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon size={24} strokeWidth={2} />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}