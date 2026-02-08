
import { motion } from 'framer-motion';
export function SupplyChainSVG() {
  // Animation variants for nodes
  const nodeVariants = {
    hidden: {
      scale: 0,
      opacity: 0
    },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.2,
        duration: 0.5,
        type: 'spring',
        stiffness: 100
      }
    }),
    pulse: {
      scale: [1, 1.05, 1],
      filter: ['brightness(1)', 'brightness(1.3)', 'brightness(1)'],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };
  // Path animation for connections
  const pathVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0
    },
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 0.6,
      transition: {
        delay: i * 0.3 + 0.5,
        duration: 1.5,
        ease: 'easeInOut'
      }
    })
  };
  return (
    <div className="w-full h-full min-h-[400px] flex items-center justify-center relative">
      <svg
        viewBox="0 0 800 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-w-2xl">

        {/* Connection Lines */}
        <motion.path
          d="M150 300 L300 150"
          stroke="#00B4D8"
          strokeWidth="2"
          custom={0}
          variants={pathVariants}
          initial="hidden"
          animate="visible" />

        <motion.path
          d="M300 150 L500 150"
          stroke="#00B4D8"
          strokeWidth="2"
          custom={1}
          variants={pathVariants}
          initial="hidden"
          animate="visible" />

        <motion.path
          d="M500 150 L650 300"
          stroke="#00B4D8"
          strokeWidth="2"
          custom={2}
          variants={pathVariants}
          initial="hidden"
          animate="visible" />

        <motion.path
          d="M150 300 L300 450"
          stroke="#00B4D8"
          strokeWidth="2"
          strokeDasharray="5 5"
          custom={1}
          variants={pathVariants}
          initial="hidden"
          animate="visible" />

        <motion.path
          d="M300 450 L500 450"
          stroke="#00B4D8"
          strokeWidth="2"
          strokeDasharray="5 5"
          custom={2}
          variants={pathVariants}
          initial="hidden"
          animate="visible" />

        <motion.path
          d="M500 450 L650 300"
          stroke="#00B4D8"
          strokeWidth="2"
          strokeDasharray="5 5"
          custom={3}
          variants={pathVariants}
          initial="hidden"
          animate="visible" />


        {/* Nodes */}
        {/* Factory Node */}
        <motion.g
          custom={0}
          variants={nodeVariants}
          initial="hidden"
          animate={['visible', 'pulse']}>

          <circle
            cx="150"
            cy="300"
            r="40"
            fill="#0B1D3A"
            stroke="#00B4D8"
            strokeWidth="2" />

          <text
            x="150"
            y="305"
            textAnchor="middle"
            fill="white"
            fontSize="12"
            fontWeight="bold">

            FACTORY
          </text>
          <circle
            cx="150"
            cy="300"
            r="50"
            stroke="#00B4D8"
            strokeWidth="1"
            opacity="0.3" />

        </motion.g>

        {/* QC Node */}
        <motion.g
          custom={1}
          variants={nodeVariants}
          initial="hidden"
          animate={['visible', 'pulse']}>

          <circle
            cx="300"
            cy="150"
            r="35"
            fill="#0B1D3A"
            stroke="#00B4D8"
            strokeWidth="2" />

          <text
            x="300"
            y="155"
            textAnchor="middle"
            fill="white"
            fontSize="12"
            fontWeight="bold">

            QC
          </text>
        </motion.g>

        {/* Warehouse Node */}
        <motion.g
          custom={2}
          variants={nodeVariants}
          initial="hidden"
          animate={['visible', 'pulse']}>

          <circle
            cx="500"
            cy="150"
            r="35"
            fill="#0B1D3A"
            stroke="#00B4D8"
            strokeWidth="2" />

          <text
            x="500"
            y="155"
            textAnchor="middle"
            fill="white"
            fontSize="12"
            fontWeight="bold">

            PORT
          </text>
        </motion.g>

        {/* Logistics Node */}
        <motion.g
          custom={2}
          variants={nodeVariants}
          initial="hidden"
          animate={['visible', 'pulse']}>

          <circle
            cx="300"
            cy="450"
            r="35"
            fill="#0B1D3A"
            stroke="#00B4D8"
            strokeWidth="2" />

          <text
            x="300"
            y="455"
            textAnchor="middle"
            fill="white"
            fontSize="12"
            fontWeight="bold">

            LOGISTICS
          </text>
        </motion.g>

        {/* Customs Node */}
        <motion.g
          custom={3}
          variants={nodeVariants}
          initial="hidden"
          animate={['visible', 'pulse']}>

          <circle
            cx="500"
            cy="450"
            r="35"
            fill="#0B1D3A"
            stroke="#00B4D8"
            strokeWidth="2" />

          <text
            x="500"
            y="455"
            textAnchor="middle"
            fill="white"
            fontSize="12"
            fontWeight="bold">

            CUSTOMS
          </text>
        </motion.g>

        {/* Destination Node */}
        <motion.g
          custom={4}
          variants={nodeVariants}
          initial="hidden"
          animate={['visible', 'pulse']}>

          <circle
            cx="650"
            cy="300"
            r="45"
            fill="#00B4D8"
            stroke="white"
            strokeWidth="2" />

          <text
            x="650"
            y="305"
            textAnchor="middle"
            fill="#0B1D3A"
            fontSize="12"
            fontWeight="bold">

            DOORSTEP
          </text>
          <circle
            cx="650"
            cy="300"
            r="60"
            stroke="#00B4D8"
            strokeWidth="1"
            opacity="0.5" />

        </motion.g>

        {/* Animated Particles moving along paths */}
        <motion.circle
          r="4"
          fill="#fff"
          initial={{
            offsetDistance: '0%'
          }}
          animate={{
            offsetDistance: '100%'
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'linear'
          }}
          style={{
            offsetPath: "path('M150 300 L300 150 L500 150 L650 300')"
          }} />

        <motion.circle
          r="4"
          fill="#48CAE4"
          initial={{
            offsetDistance: '0%'
          }}
          animate={{
            offsetDistance: '100%'
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'linear',
            delay: 2
          }}
          style={{
            offsetPath: "path('M150 300 L300 450 L500 450 L650 300')"
          }} />

      </svg>
    </div>);

}