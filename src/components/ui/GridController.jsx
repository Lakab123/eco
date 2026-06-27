import { motion, AnimatePresence } from 'framer-motion'
import { FiGrid, FiList, FiLayout, FiColumns, FiChevronDown } from 'react-icons/fi'

const GridController = ({ 
  viewMode = 'grid', 
  onViewModeChange,
  itemsPerRow = 4,
  onItemsPerRowChange,
  className = '',
  showViewToggle = true,
  showPerRowControl = true
}) => {
  const viewModes = [
    { id: 'grid', label: 'Grid', icon: FiGrid },
    { id: 'list', label: 'List', icon: FiList }
  ]

  const perRowOptions = [
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5' }
  ]

  const containerVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.3, staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`flex flex-wrap items-center gap-3 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-3 ${className}`}
    >
      {/* View Mode Toggle */}
      {showViewToggle && (
        <motion.div variants={itemVariants} className="flex items-center gap-1">
          <span className="text-xs text-gray-500 dark:text-gray-400 mr-1 hidden sm:inline">
            View:
          </span>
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
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-gray-500 dark:text-gray-400'}`} />
                  <span className="hidden sm:inline">{mode.label}</span>
                </motion.button>
              )
            })}
          </div>
        </motion.div>
      )}

      {/* Divider */}
      {showViewToggle && showPerRowControl && (
        <div className="w-px h-8 bg-gray-200 dark:bg-gray-700 hidden sm:block" />
      )}

      {/* Items Per Row Control */}
      {showPerRowControl && (
        <motion.div variants={itemVariants} className="flex items-center gap-2">
          <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:inline">
            Columns:
          </span>
          <div className="flex gap-1 bg-gray-100 dark:bg-gray-700 rounded-xl p-1">
            {perRowOptions.map((option) => {
              const isActive = itemsPerRow === option.value
              return (
                <motion.button
                  key={option.value}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onItemsPerRowChange && onItemsPerRowChange(option.value)}
                  className={`
                    px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1
                    ${isActive 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }
                  `}
                >
                  <FiColumns className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-gray-500 dark:text-gray-400'}`} />
                  {option.label}
                </motion.button>
              )
            })}
          </div>
        </motion.div>
      )}

      {/* Items Counter */}
      <motion.div variants={itemVariants} className="ml-auto text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
        <span>Showing 1-12 of 24 products</span>
      </motion.div>
    </motion.div>
  )
}

export default GridController