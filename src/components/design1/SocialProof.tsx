
import { motion } from 'framer-motion';
const companies = [
{
  name: 'TechCorp',
  opacity: 0.6
},
{
  name: 'GlobalTrade',
  opacity: 0.5
},
{
  name: 'Innovate',
  opacity: 0.7
},
{
  name: 'FutureSystems',
  opacity: 0.5
},
{
  name: 'SmartSource',
  opacity: 0.6
}];

export function SocialProof() {
  return (
    <section className="relative z-20 -mt-10 mb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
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
            duration: 0.8
          }}
          className="glass-panel rounded-2xl p-8 md:p-10">

          <p className="text-center text-gray-400 text-sm font-medium uppercase tracking-wider mb-8">
            Trusted by 500+ businesses worldwide
          </p>

          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {companies.map((company, index) =>
            <motion.div
              key={company.name}
              initial={{
                opacity: 0
              }}
              whileInView={{
                opacity: company.opacity
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: index * 0.1,
                duration: 0.5
              }}
              className="text-2xl font-bold text-white grayscale hover:grayscale-0 transition-all duration-300 cursor-default">

                {/* Placeholder for Logos - using text for now as requested */}
                <span className="font-mono tracking-tighter">
                  {company.name}
                </span>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>);

}