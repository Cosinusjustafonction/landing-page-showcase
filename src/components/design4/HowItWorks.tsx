
import { motion } from 'framer-motion';
import { MessageSquare, FileText, Factory, Ship } from 'lucide-react';
const steps = [
{
  icon: MessageSquare,
  label: 'Consultation'
},
{
  icon: FileText,
  label: 'Quotation'
},
{
  icon: Factory,
  label: 'Production'
},
{
  icon: Ship,
  label: 'Delivery'
}];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            How It Works
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A streamlined process designed for speed and transparency.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) =>
            <motion.div
              key={step.label}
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
                delay: index * 0.2
              }}
              className="flex flex-col items-center text-center bg-gray-50 md:bg-transparent p-4">

                <div className="w-16 h-16 rounded-full bg-white border-2 border-[#0EA5E9] flex items-center justify-center text-[#0EA5E9] shadow-sm mb-6 relative">
                  <step.icon size={24} />
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-navy-900 text-white text-xs flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">
                  {step.label}
                </h3>
                <p className="text-sm text-gray-500">
                  We handle the details so you don't have to.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}