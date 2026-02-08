import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MessageSquare, Search, ClipboardCheck, Ship, Home } from 'lucide-react';
const steps = [
{
  id: 1,
  title: 'Consultation',
  description: 'We analyze your requirements and product specs.',
  icon: MessageSquare
},
{
  id: 2,
  title: 'Sourcing',
  description: 'We identify and vet the best factories for your needs.',
  icon: Search
},
{
  id: 3,
  title: 'Inspection',
  description: 'Rigorous quality control before goods leave the factory.',
  icon: ClipboardCheck
},
{
  id: 4,
  title: 'Shipping',
  description: 'Handling all logistics, customs, and documentation.',
  icon: Ship
},
{
  id: 5,
  title: 'Delivery',
  description: 'Goods arrive safely at your warehouse or doorstep.',
  icon: Home
}];

export function Timeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px'
  });
  return (
    <section className="py-24 bg-navy-900/50 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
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

            Our Streamlined Process
          </motion.h2>
          <p className="text-gray-400">
            From concept to delivery in 5 simple steps
          </p>
        </div>

        <div ref={ref} className="relative">
          {/* Desktop Horizontal Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-800 -translate-y-1/2 z-0">
            <motion.div
              className="h-full bg-gradient-to-r from-electric to-teal-500 origin-left"
              initial={{
                scaleX: 0
              }}
              animate={
              isInView ?
              {
                scaleX: 1
              } :
              {
                scaleX: 0
              }
              }
              transition={{
                duration: 1.5,
                ease: 'easeInOut'
              }} />

          </div>

          {/* Mobile Vertical Line */}
          <div className="md:hidden absolute left-8 top-0 h-full w-1 bg-gray-800 z-0">
            <motion.div
              className="w-full bg-gradient-to-b from-electric to-teal-500 origin-top"
              initial={{
                scaleY: 0
              }}
              animate={
              isInView ?
              {
                scaleY: 1
              } :
              {
                scaleY: 0
              }
              }
              transition={{
                duration: 1.5,
                ease: 'easeInOut'
              }} />

          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-4 relative z-10">
            {steps.map((step, index) =>
            <motion.div
              key={step.id}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={
              isInView ?
              {
                opacity: 1,
                y: 0
              } :
              {
                opacity: 0,
                y: 20
              }
              }
              transition={{
                delay: index * 0.2 + 0.5,
                duration: 0.5
              }}
              className="flex flex-row md:flex-col items-center md:text-center gap-6 md:gap-0">

                {/* Circle Indicator */}
                <div className="relative flex-shrink-0">
                  <motion.div
                  className="w-16 h-16 rounded-full bg-navy-900 border-2 border-gray-700 flex items-center justify-center text-xl font-bold text-gray-400 z-10 relative"
                  animate={
                  isInView ?
                  {
                    borderColor: '#00B4D8',
                    color: '#fff',
                    backgroundColor: '#0B1D3A'
                  } :
                  {}
                  }
                  transition={{
                    delay: index * 0.2,
                    duration: 0.5
                  }}>

                    <step.icon className="w-6 h-6" />
                  </motion.div>
                  {/* Pulse effect behind circle */}
                  <motion.div
                  className="absolute inset-0 rounded-full bg-electric/20 z-0"
                  animate={
                  isInView ?
                  {
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5]
                  } :
                  {}
                  }
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2
                  }} />

                </div>

                {/* Content */}
                <div className="md:mt-8 pt-2 md:pt-0">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed max-w-[200px] md:mx-auto">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}