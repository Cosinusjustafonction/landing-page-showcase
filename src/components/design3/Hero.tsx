import { motion } from 'framer-motion';
import { ArrowRight, Menu } from 'lucide-react';
export function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-navy overflow-hidden flex flex-col">
      {/* Navigation */}
      <nav className="w-full px-6 py-6 flex justify-between items-center z-20">
        <div className="text-white font-black tracking-[0.2em] text-xl uppercase">
          Sourceflow
        </div>

        <div className="hidden md:flex items-center space-x-8">
          {['Services', 'How It Works', 'Products'].map((item) =>
          <a
            key={item}
            href="#"
            className="text-gray-400 hover:text-teal transition-colors text-sm font-medium tracking-wide">

              {item}
            </a>
          )}
          <button className="px-5 py-2 border border-teal/50 text-teal hover:bg-teal hover:text-navy transition-all duration-300 rounded-full text-sm font-bold uppercase tracking-wider">
            Contact Us
          </button>
        </div>

        <button className="md:hidden text-white">
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row relative">
        {/* Left Content */}
        <div className="w-full lg:w-[60%] px-6 md:px-12 lg:px-20 py-12 lg:py-20 flex flex-col justify-center z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {
                opacity: 0
              },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}>

            <div className="overflow-hidden">
              <motion.h1
                variants={{
                  hidden: {
                    y: 100,
                    opacity: 0
                  },
                  visible: {
                    y: 0,
                    opacity: 1,
                    transition: {
                      duration: 0.8,
                      ease: [0.25, 0.1, 0.25, 1]
                    }
                  }
                }}
                className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-2">

                SIMPLIFYING
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                variants={{
                  hidden: {
                    y: 100,
                    opacity: 0
                  },
                  visible: {
                    y: 0,
                    opacity: 1,
                    transition: {
                      duration: 0.8,
                      ease: [0.25, 0.1, 0.25, 1]
                    }
                  }
                }}
                className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-2">

                YOUR SUPPLY
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                variants={{
                  hidden: {
                    y: 100,
                    opacity: 0
                  },
                  visible: {
                    y: 0,
                    opacity: 1,
                    transition: {
                      duration: 0.8,
                      ease: [0.25, 0.1, 0.25, 1]
                    }
                  }
                }}
                className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8">

                CHAIN.
              </motion.h1>
            </div>

            <motion.div
              variants={{
                hidden: {
                  width: 0
                },
                visible: {
                  width: 80,
                  transition: {
                    duration: 0.8,
                    delay: 0.5
                  }
                }
              }}
              className="h-1 bg-teal mb-8" />


            <motion.p
              variants={{
                hidden: {
                  opacity: 0,
                  y: 20
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.8
                  }
                }
              }}
              className="text-gray-400 text-lg md:text-xl max-w-md mb-10 leading-relaxed">

              From factory floor in Shenzhen to your doorstep in Seattle. We
              handle the complexity so you can focus on growth.
            </motion.p>

            <motion.button
              variants={{
                hidden: {
                  opacity: 0,
                  scale: 0.9
                },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: {
                    duration: 0.5
                  }
                }
              }}
              whileHover={{
                scale: 1.05
              }}
              whileTap={{
                scale: 0.95
              }}
              className="bg-teal text-navy font-bold rounded-full px-8 py-4 text-lg inline-flex items-center gap-2 group">

              Get a Quote
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>

        {/* Right Image Placeholder */}
        <motion.div
          initial={{
            x: '100%'
          }}
          animate={{
            x: 0
          }}
          transition={{
            duration: 1,
            ease: [0.25, 0.1, 0.25, 1],
            delay: 0.2
          }}
          className="w-full lg:w-[40%] bg-navy-light relative min-h-[400px] lg:min-h-full border-l border-navy-light/50 overflow-hidden">

          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy/80 z-10" />

          {/* Abstract Warehouse Graphic Representation */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <div className="grid grid-cols-4 gap-4 w-full h-full p-8 rotate-12 scale-150">
              {Array.from({
                length: 16
              }).map((_, i) =>
              <div key={i} className="bg-teal/20 w-full h-full rounded-sm" />
              )}
            </div>
          </div>

          <div className="absolute bottom-12 left-12 z-20">
            <p className="text-teal font-bold tracking-widest uppercase text-sm mb-2">
              Logistics Center
            </p>
            <h3 className="text-white text-3xl font-bold">Global Hub 01</h3>
          </div>
        </motion.div>
      </div>
    </section>);

}