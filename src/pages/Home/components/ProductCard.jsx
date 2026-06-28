import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiShoppingCart, FiHeart, FiEye, FiInfo, FiShare2,
  FiStar,
} from 'react-icons/fi'
import { FaStore } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const {
    name,
    price,
    image,
    rating,
    description,
    discount,
    store
  } = product
  // Inside the component
  const navigate = useNavigate()
  const renderRating = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FiStar key={i} className="w-3 h-3 fill-current text-yellow-500" />)
    }
    if (hasHalfStar) {
      stars.push(<FiStar key="half" className="w-3 h-3 text-yellow-500" />)
    }
    const remainingStars = 5 - stars.length
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<FiStar key={`empty-${i}`} className="w-3 h-3 text-gray-300 dark:text-gray-600" />)
    }
    return stars
  }

  const actionIcons = [
    { icon: FiShoppingCart, label: 'Add to Cart', color: 'text-blue-500' },
    { icon: FaStore, label: 'Store Details', color: 'text-purple-500' },
    { icon: FiEye, label: 'Buy Now', color: 'text-green-500' },
    { icon: FiInfo, label: 'Product Details', color: 'text-orange-500' },
    { icon: FiHeart, label: 'Wishlist', color: 'text-red-500' },
  ]

  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
    >
      {/* Product Image */}
      <div className="relative overflow-hidden aspect-square">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-2 left-2 px-2 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold rounded-lg">
            -{discount}%
          </div>
        )}

        {/* Quick Actions - Show on Hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center"
            >
              <div className="grid grid-cols-3 gap-2 p-4">
                {actionIcons.map((action, index) => {
                  const Icon = action.icon
                  return (
                    <motion.button
                      key={action.label}
                      initial={{ opacity: 0, scale: 0.8, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: 10 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className={`p-2 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all text-white`}
                      title={action.label}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Wishlist Button */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-2 right-2 p-1.5 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          <FiHeart className={`w-4 h-4 ${isWishlisted ? 'fill-current text-red-500' : 'text-gray-600'}`} />
        </button>

        {/* Store Name */}
        {store && (
          <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur-sm rounded-full text-white text-[10px] flex items-center gap-1">
            {/* Store Details - Navigate to Store */}
            <button
              onClick={() => navigate(`/store/${product.storeId || 'techhub'}`)}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all text-white"
              title="Visit Store"
            >
              <FaStore className="w-5 h-5" />
            </button>
            {store}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-3">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-white truncate">
          {name}
        </h3>

        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 min-h-[32px]">
          {description}
        </p>

        <div className="flex items-center gap-1 mt-2">
          {renderRating(rating)}
          <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
            ({rating})
          </span>
        </div>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-800 dark:text-white">
              ${price.toFixed(2)}
            </span>
            {discount > 0 && (
              <span className="text-xs text-gray-400 line-through">
                ${(price / (1 - discount / 100)).toFixed(2)}
              </span>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-1.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-medium rounded-lg hover:shadow-lg transition-all"
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard