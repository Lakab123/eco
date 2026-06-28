import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiFilter, FiChevronDown, FiChevronUp, FiStar,
  FiTag, FiPackage, FiBox, FiX
} from 'react-icons/fi'

const ProductFilters = ({ categories, onFilterChange }) => {
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    price: true,
    rating: true,
    brand: true,
    availability: true
  })

  const [activeFilters, setActiveFilters] = useState([])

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
      options: categories.map(c => c.name)
    },
    {
      id: 'brand',
      title: 'Brand',
      icon: FiTag,
      options: ['Apple', 'Samsung', 'Sony', 'Nike', 'Adidas', 'Puma']
    },
    {
      id: 'availability',
      title: 'Availability',
      icon: FiBox,
      options: ['In Stock', 'Out of Stock', 'Pre-Order']
    }
  ]

  const addFilter = (filter) => {
    if (!activeFilters.includes(filter)) {
      setActiveFilters([...activeFilters, filter])
      onFilterChange && onFilterChange([...activeFilters, filter])
    }
  }

  const removeFilter = (filter) => {
    const newFilters = activeFilters.filter(f => f !== filter)
    setActiveFilters(newFilters)
    onFilterChange && onFilterChange(newFilters)
  }

  const clearAllFilters = () => {
    setActiveFilters([])
    onFilterChange && onFilterChange([])
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-4 sticky top-20">
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-2">
          <FiFilter className="w-4 h-4 text-amber-500" />
          Filters
        </h3>
        {activeFilters.length > 0 && (
          <button 
            onClick={clearAllFilters}
            className="text-sm text-amber-600 hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {activeFilters.map((filter) => (
            <span 
              key={filter}
              className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs rounded-full"
            >
              {filter}
              <button onClick={() => removeFilter(filter)} className="hover:text-amber-900">
                <FiX className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}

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
                        className="w-4 h-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                        onChange={(e) => {
                          if (e.target.checked) {
                            addFilter(option)
                          } else {
                            removeFilter(option)
                          }
                        }}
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
      <div className="mb-4 border-b border-gray-200 dark:border-gray-700 pb-4">
        <div className="flex items-center justify-between">
          <span className="font-medium text-gray-700 dark:text-gray-300">Price Range</span>
        </div>
        <div className="mt-2">
          <div className="flex items-center gap-4">
            <input
              type="number"
              placeholder="Min"
              className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none text-sm"
            />
            <span className="text-gray-500">to</span>
            <input
              type="number"
              placeholder="Max"
              className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none text-sm"
            />
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="mb-4 border-b border-gray-200 dark:border-gray-700 pb-4">
        <div className="flex items-center justify-between">
          <span className="font-medium text-gray-700 dark:text-gray-300">Rating</span>
        </div>
        <div className="mt-2 space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => (
            <label key={rating} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="rating"
                className="w-4 h-4 text-amber-500 focus:ring-amber-500"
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

      <button className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
        Apply Filters
      </button>
    </div>
  )
}

export default ProductFilters