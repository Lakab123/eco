import { motion } from 'framer-motion'
import { FiTrendingUp, FiClock } from 'react-icons/fi'

const SponsoredAds = ({ ads }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section>
      <div className="flex items-center gap-2 mb-4">
        <FiTrendingUp className="w-5 h-5 text-amber-500" />
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Sponsored</h2>
        <span className="px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-medium rounded-full">
          Ads
        </span>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {ads.map((ad) => (
          <motion.div
            key={ad.id}
            variants={cardVariants}
            whileHover={{ y: -8, scale: 1.01 }}
            className="group bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
          >
            <div className="relative">
              <img 
                src={ad.image} 
                alt={ad.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 px-3 py-1 bg-amber-500/90 backdrop-blur-sm text-white text-xs font-medium rounded-full flex items-center gap-1">
                <FiTrendingUp className="w-3 h-3" />
                Sponsored
              </div>
              {ad.offer && (
                <div className="absolute top-3 right-3 px-3 py-1 bg-red-500/90 backdrop-blur-sm text-white text-xs font-bold rounded-full">
                  {ad.offer}
                </div>
              )}
            </div>
            <div className="p-5">
              <h3 className="font-semibold text-gray-800 dark:text-white">{ad.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{ad.description}</p>
              <div className="flex items-center justify-between mt-4">
                <span className="flex items-center gap-1 text-xs text-gray-400">
                  <FiClock className="w-3 h-3" />
                  {ad.expiry}
                </span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all"
                >
                  {ad.cta}
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default SponsoredAds