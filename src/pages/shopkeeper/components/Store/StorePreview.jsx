import { motion } from 'framer-motion'
import { FiStar, FiHeart, FiShoppingCart, FiEye, FiShare2 } from 'react-icons/fi'

const StorePreview = ({ store, products = [] }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden">
      {/* Store Header */}
      <div className="relative">
        <div className="h-48 bg-gradient-to-r from-amber-500 to-orange-600" />
        <div className="absolute -bottom-12 left-6">
          <div className="w-24 h-24 rounded-full border-4 border-white dark:border-slate-800 overflow-hidden bg-white">
            <img src={store?.logo || 'https://via.placeholder.com/100'} alt="Store" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
            <FiShare2 className="w-4 h-4 text-gray-700" />
          </button>
          <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
            <FiHeart className="w-4 h-4 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Store Info */}
      <div className="pt-14 px-6 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">{store?.name || 'My Store'}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{store?.slogan || 'Quality products, fast delivery'}</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1">
                <FiStar className="w-4 h-4 text-yellow-500" />
                {store?.rating || '4.8'} ★
              </span>
              <span>{store?.followers || '1.2k'} followers</span>
              <span>{store?.products || '234'} products</span>
            </div>
          </div>
          <button className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 text-sm font-medium">
            Follow Store
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-6 pb-6">
        <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Featured Products</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {products.slice(0, 6).map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-gray-50 dark:bg-gray-700 rounded-xl overflow-hidden group"
            >
              <div className="relative">
                <div className="h-32 bg-gray-200 dark:bg-gray-600" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                    <FiEye className="w-4 h-4 text-gray-700" />
                  </button>
                  <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                    <FiHeart className="w-4 h-4 text-gray-700" />
                  </button>
                  <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                    <FiShoppingCart className="w-4 h-4 text-gray-700" />
                  </button>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-gray-800 dark:text-white truncate">{product.name || `Product ${index + 1}`}</p>
                <div className="flex items-center gap-1 mt-1">
                  <FiStar className="w-3 h-3 text-yellow-500 fill-current" />
                  <span className="text-xs text-gray-600 dark:text-gray-300">{product.rating || '4.5'}</span>
                </div>
                <p className="text-sm font-bold text-amber-600 mt-1">${product.price || '49.99'}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default StorePreview