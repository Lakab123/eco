import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGrid, FiList, FiColumns, FiChevronDown, FiCheck } from 'react-icons/fi'

const GridControllerDropdown = ({ 
  viewMode = 'grid', 
  onViewModeChange,
  itemsPerRow = 4,
  onItemsPerRowChange,
  className = ''
}) => {
  const [isPerRowOpen, setIsPerRowOpen] = useState(false)

  const viewModes = [
    { id: 'grid', label: 'Grid View', icon: FiGrid },
    { id: 'list', label: 'List View', icon: FiList }
  ]

  const perRowOptions = [
    { value: 3, label: '3 Columns' },
    { value: 4, label: '4 Columns' },
    { value: 5, label: '5 Columns' }
  ]

  const currentView = viewModes.find(m => m.id === viewMode)
  const currentPerRow = perRowOptions.find(o => o.value === itemsPerRow)

  return (
    <div className={`flex items-center gap-3 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-3 ${className}`}>
      {/* View Mode Toggle */}
      <div className="flex rounded-xl bg-gray-100 dark:bg-gray-700 p-1">
        {viewModes.map((mode) => {
          const Icon = mode.icon
          const isActive = viewMode === mode.id
          return (
            <motion.button
              key={mode.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onViewModeChange && onViewModeChange(mode.id)}
              className={`
                px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1.5
                ${isActive 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25' 
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }
              `}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500 dark:text-gray-400'}`} />
              <span className="hidden sm:inline">{mode.label}</span>
            </motion.button>
          )
        })}
      </div>

      {/* Divider */}
      <div className="w-px h-8 bg-gray-200 dark:bg-gray-700" />

      {/* Per Row Dropdown */}
      <div className="relative">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsPerRowOpen(!isPerRowOpen)}
          className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-700 rounded-xl text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
          <FiColumns className="w-4 h-4" />
          <span className="hidden sm:inline">{currentPerRow?.label || '4 Columns'}</span>
          <FiChevronDown className={`w-3.5 h-3.5 transition-transform ${isPerRowOpen ? 'rotate-180' : ''}`} />
        </motion.button>

        <AnimatePresence>
          {isPerRowOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
            >
              <div className="p-1">
                {perRowOptions.map((option) => {
                  const isActive = itemsPerRow === option.value
                  return (
                    <motion.button
                      key={option.value}
                      whileHover={{ x: 4 }}
                      onClick={() => {
                        onItemsPerRowChange && onItemsPerRowChange(option.value)
                        setIsPerRowOpen(false)
                      }}
                      className={`
                        w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors
                        ${isActive 
                          ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }
                      `}
                    >
                      <span>{option.label}</span>
                      {isActive && <FiCheck className="w-4 h-4 text-blue-500" />}
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Items Counter */}
      <div className="ml-auto text-xs text-gray-500 dark:text-gray-400 hidden md:block">
        <span>Showing 1-12 of 24 products</span>
      </div>
    </div>
  )
}

export default GridControllerDropdown