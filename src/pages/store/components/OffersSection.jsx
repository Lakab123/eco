import { motion } from 'framer-motion'
import { FiTag, FiClock, FiShoppingBag } from 'react-icons/fi'

const OffersSection = ({ offers }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const getGradient = (type) => {
    const gradients = {
      'flash-sale': 'from-red-500 to-orange-500',
      'festival': 'from-purple-500 to-pink-500',
      'seasonal': 'from-emerald-500 to-teal-500',
      'mega-discount': 'from-blue-500 to-indigo-500',
      'bogo': 'from-amber-500 to-orange-500',
      'limited': 'from-rose-500 to-red-500'
    }
    return gradients[type] || 'from-amber-500 to-orange-500'
  }

  return (
    <section>
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
        <FiTag className="w-6 h-6 text-amber-500" />
        Special Offers
      </h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {offers.map((offer) => (
          <motion.div
            key={offer.id}
            variants={cardVariants}
            whileHover={{ y: -6 }}
            className="group bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
          >
            <div className={`relative h-40 bg-gradient-to-r ${getGradient(offer.type)}`}>
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <div className="text-center text-white">
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium mb-2">
                    {offer.badge}
                  </span>
                  <h3 className="text-xl font-bold">{offer.title}</h3>
                  <p className="text-white/90 text-sm">{offer.description}</p>
                </div>
              </div>
              <div className="absolute top-3 right-3 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-medium">
                {offer.discount}
              </div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <FiClock className="w-3 h-3" />
                Valid until: {offer.validUntil}
              </span>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all flex items-center gap-2"
              >
                <FiShoppingBag className="w-4 h-4" />
                Shop Now
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default OffersSection