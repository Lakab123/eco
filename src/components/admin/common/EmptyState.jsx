import { motion } from 'framer-motion'
import { FiPackage, FiPlus, FiRefreshCw } from 'react-icons/fi'

const EmptyState = ({ 
  title = 'No items found',
  description = 'There are no items to display at the moment.',
  icon = FiPackage,
  actionText = 'Add New',
  onAction,
  onRefresh
}) => {
  const Icon = icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-12"
    >
      <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon className="w-10 h-10 text-gray-400 dark:text-gray-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-sm mx-auto">
        {description}
      </p>
      <div className="flex gap-3 justify-center mt-4">
        {onAction && (
          <button
            onClick={onAction}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2 text-sm font-medium"
          >
            <FiPlus className="w-4 h-4" />
            {actionText}
          </button>
        )}
        {onRefresh && (
          <button
            onClick={onRefresh}
            className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center gap-2 text-sm font-medium"
          >
            <FiRefreshCw className="w-4 h-4" />
            Refresh
          </button>
        )}
      </div>
    </motion.div>
  )
}

export default EmptyState