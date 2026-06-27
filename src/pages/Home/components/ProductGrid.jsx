import { motion, AnimatePresence } from 'framer-motion'
import ProductCard from './ProductCard'
import SkeletonLoader from '../../../components/ui/SkeletonLoader'

const ProductGrid = ({ products, itemsPerRow = 4, viewMode = 'grid', isLoading = false }) => {
  const gridCols = {
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
  }

  if (isLoading) {
    return (
      <div className={`grid ${gridCols[itemsPerRow]} gap-4`}>
        {[...Array(8)].map((_, i) => (
          <SkeletonLoader key={i} type="product" />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">No products found</p>
      </div>
    )
  }

  return (
    <motion.div
      layout
      className={`grid ${gridCols[itemsPerRow]} gap-4`}
    >
      <AnimatePresence>
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: index * 0.05 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  )
}

export default ProductGrid