
import { motion } from 'framer-motion';
const steps = [
{
  number: '01',
  title: 'Share Requirements',
  description:
  'Tell us about your product specs, target price, and quantity.'
},
{
  number: '02',
  title: 'Factory Matching',
  description: 'We identify the best 3 factories and negotiate pricing.'
},
{
  number: '03',
  title: 'Production & QC',
  description:
  'Manufacturing begins with strict quality control checkpoints.'
},
{
  number: '04',
  title: 'Delivered to Door',
  description: 'We handle shipping, customs, and final delivery to you.'
}];

export function HowItWorks() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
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
            className="text-3xl md:text-4xl font-bold text-[#0A1628] mb-4">

            How It Works
          </motion.h2>
          <p className="text-gray-600">
            From concept to delivery in four simple steps.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-gray-100">
            <motion.div
              initial={{
                width: 0
              }}
              whileInView={{
                width: '100%'
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 1.5,
                ease: 'easeInOut'
              }}
              className="h-full bg-[#0D9488]" />

          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) =>
            <motion.div
              key={step.number}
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
                delay: index * 0.2
              }}
              className="flex flex-col items-center text-center md:items-start md:text-left">

                <div className="w-16 h-16 rounded-full bg-white border-4 border-[#0D9488] text-[#0D9488] font-bold text-xl flex items-center justify-center mb-6 shadow-lg">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-[#0A1628] mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}