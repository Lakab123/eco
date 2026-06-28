import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiEye } from 'react-icons/fi'
import ProductCard from './ProductCard'

const CategoryCabinet = ({ category, products, isLoading = false }) => {
  const scrollRef = useRef(null)
  const [showAll, setShowAll] = useState(false)

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div className="h-8 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
          <div className="h-6 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
        </div>
        <div className="flex gap-4 overflow-x-auto">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-64 flex-shrink-0">
              <div className="bg-gray-200 dark:bg-gray-700 rounded-2xl h-80 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (products.length === 0) return null

  return (
    <section className="space-y-4">
      {/* Cabinet Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center text-white text-2xl">
            {category.icon}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">{category.name}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{products.length} products</p>
          </div>
        </div>
        <button 
          onClick={() => setShowAll(!showAll)}
          className="text-sm text-amber-600 dark:text-amber-400 hover:underline font-medium flex items-center gap-1"
        >
          <FiEye className="w-4 h-4" />
          {showAll ? 'Show Less' : 'View All'}
        </button>
      </div>

      {/* Products */}
      {showAll ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.slice(0, 6).map((product) => (
              <div key={product.id} className="w-64 flex-shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          
          {products.length > 4 && (
            <>
              <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 p-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white dark:hover:bg-slate-700 transition-colors -ml-3"
              >
                <FiChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </button>
              <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white dark:hover:bg-slate-700 transition-colors -mr-3"
              >
                <FiChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </button>
            </>
          )}
        </div>
      )}
    </section>
  )
}

export default CategoryCabinet