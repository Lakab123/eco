import { motion } from 'framer-motion'
import { 
  FiShield, FiTruck, FiCreditCard, FiPackage,
  FiRefreshCw, FiAward, FiCheckCircle, FiClock
} from 'react-icons/fi'

const StoreHighlights = () => {
  const highlights = [
    { icon: FiShield, label: 'Trusted Seller', color: 'emerald' },
    { icon: FiTruck, label: 'Fast Delivery', color: 'blue' },
    { icon: FiCreditCard, label: 'Secure Payments', color: 'purple' },
    { icon: FiPackage, label: 'Free Shipping', color: 'teal' },
    { icon: FiRefreshCw, label: 'Easy Returns', color: 'orange' },
    { icon: FiAward, label: 'Top Rated Store', color: 'amber' },
    { icon: FiCheckCircle, label: 'Verified Store', color: 'green' },
    { icon: FiClock, label: '24/7 Support', color: 'rose' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
    >
      {highlights.map((highlight) => {
        const Icon = highlight.icon
        return (
          <motion.div
            key={highlight.label}
            variants={itemVariants}
            whileHover={{ y: -4, scale: 1.02 }}
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl shadow-lg p-4 text-center border border-gray-100 dark:border-gray-700"
          >
            <div className={`w-12 h-12 mx-auto rounded-xl bg-${highlight.color}-100 dark:bg-${highlight.color}-900/20 flex items-center justify-center mb-2`}>
              <Icon className={`w-6 h-6 text-${highlight.color}-600 dark:text-${highlight.color}-400`} />
            </div>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{highlight.label}</p>
          </motion.div>
        )
      })}
    </motion.div>
  )
}

export default StoreHighlights