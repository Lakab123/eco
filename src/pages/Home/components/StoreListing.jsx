import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FiStar, FiUsers, FiPackage, FiChevronRight } from 'react-icons/fi'

const StoreListing = ({ stores = [] }) => {
  const navigate = useNavigate()

  if (stores.length === 0) return null

  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          🏪 Featured Stores
        </h2>
        <button className="text-sm text-blue-600 hover:underline font-medium">
          View All Stores
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {stores.map((store, index) => (
          <motion.div
            key={store.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -4 }}
            onClick={() => navigate(`/store/${store.id}`)}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer group"
          >
            <div className="relative">
              <img 
                src={store.coverImage || 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=200&fit=crop'} 
                alt={store.name}
                className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -bottom-8 left-4">
                <div className="w-16 h-16 rounded-xl border-4 border-white dark:border-slate-800 shadow-lg overflow-hidden bg-white">
                  <img 
                    src={store.logo || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop'} 
                    alt={store.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              {store.verified && (
                <div className="absolute top-2 right-2 px-2 py-0.5 bg-emerald-500 text-white text-xs font-medium rounded-full">
                  Verified
                </div>
              )}
            </div>

            <div className="pt-10 px-4 pb-4">
              <h3 className="font-semibold text-gray-800 dark:text-white truncate">
                {store.name}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {store.slogan || 'Quality products, fast delivery'}
              </p>
              
              <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <FiStar className="w-3 h-3 text-yellow-500" />
                  {store.rating || '4.8'}
                </span>
                <span className="flex items-center gap-1">
                  <FiUsers className="w-3 h-3" />
                  {store.followers || '1.2k'}
                </span>
                <span className="flex items-center gap-1">
                  <FiPackage className="w-3 h-3" />
                  {store.products || '234'}
                </span>
              </div>

              <button className="mt-3 w-full px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2">
                Visit Store
                <FiChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default StoreListing