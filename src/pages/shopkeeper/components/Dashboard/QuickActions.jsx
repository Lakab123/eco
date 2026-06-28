import { motion } from 'framer-motion'
import { 
  FiPlus, FiPackage, FiTrendingUp, FiGift,
  FiCalendar, FiUsers, FiMessageCircle, FiBarChart2,
  FiShoppingBag, FiStar
} from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

const QuickActions = () => {
  const navigate = useNavigate()

  const actions = [
    { label: 'Add Product', icon: FiPlus, color: 'emerald', path: '/shopkeeper/products' },
    { label: 'Create Offer', icon: FiGift, color: 'rose', path: '/shopkeeper/offers' },
    { label: 'Create Ad', icon: FiTrendingUp, color: 'purple', path: '/shopkeeper/ads' },
    { label: 'Create Event', icon: FiCalendar, color: 'blue', path: '/shopkeeper/events' },
    { label: 'View Orders', icon: FiShoppingBag, color: 'amber', path: '/shopkeeper/orders' },
    { label: 'Manage Customers', icon: FiUsers, color: 'teal', path: '/shopkeeper/customers' },
    { label: 'Reply Reviews', icon: FiStar, color: 'yellow', path: '/shopkeeper/reviews' },
    { label: 'Check Analytics', icon: FiBarChart2, color: 'indigo', path: '/shopkeeper/analytics' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
    >
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {actions.map((action) => (
          <motion.button
            key={action.label}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(action.path)}
            className={`p-4 bg-${action.color}-50 dark:bg-${action.color}-900/20 rounded-xl hover:shadow-md transition-all duration-200 text-center`}
          >
            <action.icon className={`w-6 h-6 mx-auto mb-2 text-${action.color}-500`} />
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              {action.label}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

export default QuickActions