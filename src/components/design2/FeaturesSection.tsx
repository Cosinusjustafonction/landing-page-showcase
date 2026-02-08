
import { motion } from 'framer-motion';
import { Factory, ShieldCheck, Truck, Palette } from 'lucide-react';
const features = [
{
  icon: Factory,
  title: 'Factory Sourcing',
  description:
  'Direct access to verified manufacturers with proven track records in your specific product category.'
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
  'Seamless shipping solutions from factory floor to your warehouse, handling all customs and duties.'
},
{
  icon: Palette,
  title: 'Custom Branding',
  description:
  'Full private labeling services including custom packaging, inserts, and product modifications.'
}];

export function FeaturesSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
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

            Why Choose SourceFlow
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
            className="text-gray-600 max-w-2xl mx-auto">

            We bridge the gap between your business and Chinese manufacturing
            excellence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            whileHover={{
              y: -5
            }}
            className="bg-white p-8 rounded-2xl border border-[#0A1628]/10 shadow-sm hover:shadow-md transition-all duration-300">

              <div className="h-12 w-12 bg-[#0D9488]/10 rounded-lg flex items-center justify-center mb-6">
                <feature.icon className="h-6 w-6 text-[#0D9488]" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1628] mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}