import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiFilter, FiX, FiChevronDown, FiChevronUp,
  FiStar, FiTag, FiPackage, FiBox
} from 'react-icons/fi'

const ProductFilters = ({ 
  categories, 
  onFilterChange, 
  onSortChange,
  onViewModeChange,
  onItemsPerRowChange 
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    price: true,
    rating: true,
    brands: true,
    availability: true
  })

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const filterSections = [
    {
      id: 'categories',
      title: 'Categories',
      icon: FiPackage,
      options: categories
    },
    {
      id: 'productType',
      title: 'Product Type',
      icon: FiBox,
      options: ['Physical', 'Digital', 'Service']
    },
    {
      id: 'productKind',
      title: 'Product Kind',
      icon: FiTag,
      options: ['New', 'Used', 'Refurbished']
    }
  ]

  const sortOptions = [
    { label: 'Latest', value: 'latest' },
    { label: 'Popular', value: 'popular' },
    { label: 'Price: Low to High', value: 'price_low' },
    { label: 'Price: High to Low', value: 'price_high' },
    { label: 'Highest Rated', value: 'rating' }
  ]

  return (
    <>
      {/* Mobile Filter Toggle */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden w-full mb-4 px-4 py-3 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center gap-2 text-gray-700 dark:text-gray-300"
      >
        <FiFilter className="w-5 h-5" />
        Filter Products
      </button>

      {/* Filter Drawer - Desktop */}
      <div className="hidden lg:block bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto">
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold text-gray-800 dark:text-white">Filters</h3>
          <button className="text-sm text-blue-600 hover:underline">Reset All</button>
        </div>

        {/* Sort By */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Sort By
          </label>
          <select
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 transition-all duration-200 outline-none text-sm"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Grid Controller */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Products Per Row
          </label>
          <div className="flex gap-2">
            {[3, 4, 5].map((count) => (
              <button
                key={count}
                onClick={() => onItemsPerRowChange(count)}
                className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                {count}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Sections */}
        {filterSections.map((section) => (
          <div key={section.id} className="mb-4 border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0">
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between py-2"
            >
              <div className="flex items-center gap-2">
                <section.icon className="w-4 h-4 text-gray-500" />
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  {section.title}
                </span>
              </div>
              {expandedSections[section.id] ? (
                <FiChevronUp className="w-4 h-4 text-gray-500" />
              ) : (
                <FiChevronDown className="w-4 h-4 text-gray-500" />
              )}
            </button>

            <AnimatePresence>
              {expandedSections[section.id] && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-2 pt-2">
                    {section.options.map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-600 dark:text-gray-400">{option}</span>
                      </label>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        {/* Price Range */}
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700 dark:text-gray-300">Price Range</span>
          </div>
          <div className="mt-2">
            <div className="flex items-center gap-4">
              <input
                type="number"
                placeholder="Min"
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 transition-all duration-200 outline-none text-sm"
              />
              <span className="text-gray-500">to</span>
              <input
                type="number"
                placeholder="Max"
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 transition-all duration-200 outline-none text-sm"
              />
            </div>
          </div>
        </div>

        {/* Rating Filter */}
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700 dark:text-gray-300">Rating</span>
          </div>
          <div className="mt-2 space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <label key={rating} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className={`w-4 h-4 ${i < rating ? 'fill-current text-yellow-500' : 'text-gray-300 dark:text-gray-600'}`}
                    />
                  ))}
                  <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">& up</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700 dark:text-gray-300">Availability</span>
          </div>
          <div className="mt-2 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">In Stock</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">Out of Stock</span>
            </label>
          </div>
        </div>

        <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
          Apply Filters
        </button>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-80 bg-white dark:bg-gray-800 z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <h3 className="font-semibold text-gray-800 dark:text-white">Filters</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <FiX className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="p-4">
                {/* Same filter content as desktop */}
                <div className="space-y-4">
                  {/* Copy the same filter content here */}
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Filters content here (same as desktop)
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default ProductFilters