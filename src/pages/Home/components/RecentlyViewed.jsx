import { motion } from 'framer-motion'
import { FiClock } from 'react-icons/fi'

const RecentlyViewed = ({ products }) => {
  if (products.length === 0) return null

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="py-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <FiClock className="w-5 h-5 text-blue-500" />
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          Recently Viewed
        </h2>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {products.map((product) => (
          <motion.div
            key={product.id}
            whileHover={{ scale: 1.02 }}
            className="flex-shrink-0 w-32"
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-32 object-cover"
                loading="lazy"
              />
              <div className="p-2">
                <p className="text-xs font-medium text-gray-800 dark:text-white truncate">
                  {product.name}
                </p>
                <p className="text-xs font-bold text-blue-600">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}

export default RecentlyViewed