import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiX, FiFilter } from 'react-icons/fi'

const SearchBar = ({ 
  onSearch, 
  placeholder = 'Search...', 
  className = '',
  showFilters = false,
  filters = []
}) => {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [showFilterDropdown, setShowFilterDropdown] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState('all')

  const handleSearch = (value) => {
    setQuery(value)
    onSearch && onSearch(value, selectedFilter)
  }

  const clearSearch = () => {
    setQuery('')
    onSearch && onSearch('', selectedFilter)
  }

  return (
    <div className={`relative ${className}`}>
      <div className={`relative flex items-center transition-all duration-200 ${
        isFocused ? 'ring-2 ring-blue-500' : ''
      }`}>
        <FiSearch className="absolute left-3 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2.5 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-transparent focus:bg-white dark:focus:bg-gray-600 transition-all duration-200 outline-none"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
          >
            <FiX className="w-4 h-4 text-gray-400" />
          </button>
        )}
        {showFilters && (
          <button
            onClick={() => setShowFilterDropdown(!showFilterDropdown)}
            className="absolute right-10 p-1.5 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
          >
            <FiFilter className="w-4 h-4 text-gray-400" />
          </button>
        )}
      </div>

      {/* Filter Dropdown */}
      <AnimatePresence>
        {showFilterDropdown && filters.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden"
          >
            <div className="p-2">
              <button
                onClick={() => {
                  setSelectedFilter('all')
                  onSearch && onSearch(query, 'all')
                  setShowFilterDropdown(false)
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  selectedFilter === 'all' 
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                All
              </button>
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => {
                    setSelectedFilter(filter.value)
                    onSearch && onSearch(query, filter.value)
                    setShowFilterDropdown(false)
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    selectedFilter === filter.value 
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SearchBar