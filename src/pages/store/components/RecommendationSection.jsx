import { motion } from 'framer-motion'
import { FiClock, FiTrendingUp, FiUsers } from 'react-icons/fi'
import ProductCard from './ProductCard'

const RecommendationSection = ({ products }) => {
  const sections = [
    { title: 'Recently Viewed', icon: FiClock, products: products.slice(0, 4) },
    { title: 'You May Also Like', icon: FiTrendingUp, products: products.slice(2, 6) },
    { title: 'Popular in This Store', icon: FiUsers, products: products.slice(4, 8) },
  ]

  return (
    <div className="space-y-8">
      {sections.map((section, index) => (
        <motion.div
          key={section.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <section.icon className="w-5 h-5 text-amber-500" />
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">{section.title}</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {section.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default RecommendationSection