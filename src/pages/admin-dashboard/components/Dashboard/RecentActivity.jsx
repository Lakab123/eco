import { motion } from 'framer-motion'
import { 
  FiShoppingBag, FiPackage, FiUser, FiTrendingUp,
  FiGift, FiAlertCircle, FiClock
} from 'react-icons/fi'

const RecentActivity = () => {
  const activities = [
    { id: 1, type: 'order', message: 'New order #ORD-1234 placed by John Doe', time: '5 min ago', icon: FiShoppingBag, color: 'emerald' },
    { id: 2, type: 'product', message: 'Product "Wireless Headphones" updated', time: '1 hour ago', icon: FiPackage, color: 'teal' },
    { id: 3, type: 'customer', message: 'New customer Jane Smith registered', time: '2 hours ago', icon: FiUser, color: 'blue' },
    { id: 4, type: 'promotion', message: 'Flash sale promotion started', time: '3 hours ago', icon: FiTrendingUp, color: 'purple' },
    { id: 5, type: 'coupon', message: 'New coupon "SAVE20" created', time: '4 hours ago', icon: FiGift, color: 'rose' },
    { id: 6, type: 'stock', message: 'Low stock alert for product "Gaming Keyboard"', time: '5 hours ago', icon: FiAlertCircle, color: 'amber' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Recent Activity</h3>
        <button className="text-sm text-emerald-600 hover:underline font-medium">View All</button>
      </div>
      <div className="space-y-3">
        {activities.map((activity, index) => {
          const Icon = activity.icon
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className={`p-2 rounded-lg bg-${activity.color}-100 dark:bg-${activity.color}-900/20`}>
                <Icon className={`w-4 h-4 text-${activity.color}-600 dark:text-${activity.color}-400`} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-700 dark:text-gray-300">{activity.message}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 flex items-center gap-1">
                  <FiClock className="w-3 h-3" />
                  {activity.time}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

export default RecentActivity