
import { motion } from 'framer-motion';
const steps = [
{
  id: '01',
  title: 'Share Requirements',
  description:
  'Send us your specs, drawings, or samples. We analyze feasibility immediately.'
},
{
  id: '02',
  title: 'We Source & Verify',
  description:
  'We match you with vetted factories and provide detailed quotes within 48 hours.'
},
{
  id: '03',
  title: 'Quality Assurance',
  description:
  'Production starts only after sample approval. We inspect every batch.'
},
{
  id: '04',
  title: 'Delivered to Door',
  description:
  'We handle shipping, customs, and duties. You receive goods ready to sell.'
}];

export function HowItWorks() {
  return (
    <section className="w-full bg-navy py-24 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
            How It <span className="text-teal">Works</span>
          </h2>
        </div>

        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 border-t-2 border-dashed border-teal/30 z-0" />

          {/* Mobile Connecting Line */}
          <div className="md:hidden absolute top-0 left-8 w-0.5 h-full border-l-2 border-dashed border-teal/30 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
            {steps.map((step, index) =>
            <motion.div
              key={step.id}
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
                delay: index * 0.2,
                duration: 0.6
              }}
              className="relative z-10 pl-20 md:pl-0">

                {/* Number Circle/Background */}
                <div className="absolute left-0 top-0 md:relative md:mb-6 flex items-center justify-center">
                  <div className="w-16 h-16 bg-navy border-2 border-teal rounded-full flex items-center justify-center md:mx-auto md:bg-navy">
                    <span className="text-2xl font-black text-teal">
                      {step.id}
                    </span>
                  </div>
                </div>

                <div className="md:text-center">
                  <h3 className="text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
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