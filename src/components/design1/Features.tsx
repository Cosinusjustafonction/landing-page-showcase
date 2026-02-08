
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  DollarSign,
  Truck,
  Package,
  CheckCircle,
  MapPin } from
'lucide-react';
const features = [
{
  icon: ShieldCheck,
  title: 'Quality Assurance',
  description:
  'Rigorous on-site inspections at every production stage to ensure zero defects.'
},
{
  icon: DollarSign,
  title: 'Competitive Pricing',
  description:
  'Direct factory access and bulk negotiation power to get you the best margins.'
},
{
  icon: Truck,
  title: 'Fast Shipping',
  description:
  'Optimized logistics routes including air, sea, and rail freight options.'
},
{
  icon: Package,
  title: 'Custom Packaging',
  description:
  'Full private labeling and custom packaging solutions for brand consistency.'
},
{
  icon: CheckCircle,
  title: 'Supplier Verification',
  description:
  'Thorough vetting of all manufacturers to ensure legitimacy and capability.'
},
{
  icon: MapPin,
  title: 'End-to-End Tracking',
  description:
  'Real-time updates on your shipment location from factory floor to your door.'
}];

export function Features() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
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
            className="text-3xl md:text-4xl font-bold text-white mb-4">

            Why Businesses Choose Us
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
              delay: 0.2
            }}
            className="text-gray-400 text-lg">

            We combine local expertise with modern technology to remove the
            risks of global sourcing.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
              delay: index * 0.1,
              duration: 0.5
            }}
            className="glass-panel p-8 rounded-xl hover:bg-white/10 transition-colors group">

              <div className="w-12 h-12 rounded-lg bg-electric/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-electric" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}