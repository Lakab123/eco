import { motion } from 'framer-motion'
import { 
  FiPlus, FiSearch, FiUsers, FiPackage, FiShoppingBag,
  FiTrendingUp, FiGift, FiMessageCircle, FiCalendar,
  FiCheckSquare, FiAlertCircle
} from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

const QuickActions = () => {
  const navigate = useNavigate()

  const actions = [
    { label: 'New Order', icon: FiPlus, color: 'emerald', path: '/admin/orders' },
    { label: 'Add Product', icon: FiPackage, color: 'teal', path: '/admin/products' },
    { label: 'View Customers', icon: FiUsers, color: 'blue', path: '/admin/customers' },
    { label: 'Check Inventory', icon: FiAlertCircle, color: 'amber', path: '/admin/inventory' },
    { label: 'Create Coupon', icon: FiGift, color: 'purple', path: '/admin/coupons' },
    { label: 'Support Tickets', icon: FiMessageCircle, color: 'rose', path: '/admin/support' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
    >
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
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