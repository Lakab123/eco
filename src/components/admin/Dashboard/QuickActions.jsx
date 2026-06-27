import { motion } from 'framer-motion'
import { FiPlus, FiSearch, FiUsers, FiPackage, FiSettings, FiBarChart2 } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

const QuickActions = () => {
  const navigate = useNavigate()

  const actions = [
    { label: 'Add Product', icon: FiPlus, color: 'blue', path: '/admin/products/add' },
    { label: 'View Orders', icon: FiSearch, color: 'purple', path: '/admin/orders' },
    { label: 'Manage Users', icon: FiUsers, color: 'green', path: '/admin/customers' },
    { label: 'Inventory', icon: FiPackage, color: 'orange', path: '/admin/products' },
    { label: 'Settings', icon: FiSettings, color: 'gray', path: '/admin/settings' },
    { label: 'Analytics', icon: FiBarChart2, color: 'indigo', path: '/admin/analytics' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
    >
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <motion.button
            key={action.label}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(action.path)}
            className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:shadow-md transition-all duration-200 text-center"
          >
            <action.icon className={`w-6 h-6 mx-auto mb-2 text-${action.color}-500`} />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {action.label}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

export default QuickActions