
import { motion } from 'framer-motion';
import { Package, Search, Truck, Settings } from 'lucide-react';
const features = [
{
  id: '01',
  title: 'Product Sourcing',
  description:
  'We identify the top 1% of factories that match your exact specifications, negotiating the best terms without compromising quality.',
  icon: Search,
  size: 'large'
},
{
  id: '02',
  title: 'Quality Inspection',
  description:
  'Rigorous on-site inspections at every stage of production to ensure zero defects.',
  icon: Settings,
  size: 'small'
},
{
  id: '03',
  title: 'Logistics & Shipping',
  description:
  'End-to-end freight management, customs clearance, and last-mile delivery to your warehouse.',
  icon: Truck,
  size: 'small'
},
{
  id: '04',
  title: 'Custom Manufacturing',
  description:
  'From prototype to mass production, we manage the entire engineering and tooling process for your unique products.',
  icon: Package,
  size: 'large'
}];

export function Features() {
  return (
    <section className="w-full bg-white py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.span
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
            className="text-teal font-bold tracking-[0.2em] uppercase text-sm block mb-4">

            What We Do
          </motion.span>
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
            transition={{
              delay: 0.1
            }}
            className="text-4xl md:text-6xl font-black text-navy tracking-tight">

            End-to-End Sourcing Solutions
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) =>
          <motion.div
            key={feature.id}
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
              delay: index * 0.1,
              duration: 0.6
            }}
            className={`
                relative p-8 md:p-12 bg-gray-50 border border-gray-100 hover:shadow-xl transition-shadow duration-300 group
                ${feature.size === 'large' ? 'md:col-span-2' : 'md:col-span-1'}
              `}>

              <div className="flex justify-between items-start mb-8">
                <span className="text-5xl font-black text-teal/20 group-hover:text-teal transition-colors duration-500">
                  {feature.id}
                </span>
                <feature.icon className="w-8 h-8 text-navy" />
              </div>

              <h3 className="text-2xl font-bold text-navy mb-4 group-hover:text-teal transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {feature.description}
              </p>

              <div className="absolute bottom-0 left-0 w-0 h-1 bg-teal group-hover:w-full transition-all duration-500" />
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}