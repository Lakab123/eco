import { motion } from 'framer-motion'
import { 
  FiUsers, FiUserPlus, FiShoppingBag, FiClock, FiPackage, 
  FiDollarSign, FiTrendingUp, FiTrendingDown, FiAlertCircle,
  FiCheckCircle, FiXCircle, FiTruck, FiRotateCcw, FiBarChart2
} from 'react-icons/fi'

const StatsCards = () => {
  const stats = [
    { label: 'Total Users', value: '24,583', change: '+12.5%', trend: 'up', icon: FiUsers, color: 'blue' },
    { label: 'Active Users', value: '18,234', change: '+8.3%', trend: 'up', icon: FiUserPlus, color: 'green' },
    { label: 'New Registrations', value: '1,284', change: '+23.1%', trend: 'up', icon: FiUserPlus, color: 'purple' },
    { label: 'Total Orders', value: '12,847', change: '+15.7%', trend: 'up', icon: FiShoppingBag, color: 'indigo' },
    { label: 'Pending Orders', value: '342', change: '-5.2%', trend: 'down', icon: FiClock, color: 'yellow' },
    { label: 'Processing Orders', value: '567', change: '+3.8%', trend: 'up', icon: FiPackage, color: 'orange' },
    { label: 'Dispatched Orders', value: '8,234', change: '+18.4%', trend: 'up', icon: FiTruck, color: 'cyan' },
    { label: 'Delivered Orders', value: '3,154', change: '+22.1%', trend: 'up', icon: FiCheckCircle, color: 'green' },
    { label: 'Cancelled Orders', value: '89', change: '-2.3%', trend: 'down', icon: FiXCircle, color: 'red' },
    { label: 'Returned Orders', value: '47', change: '+1.8%', trend: 'up', icon: FiRotateCcw, color: 'pink' },
    { label: 'Total Products', value: '5,891', change: '+6.7%', trend: 'up', icon: FiPackage, color: 'teal' },
    { label: 'Out of Stock', value: '124', change: '+15.3%', trend: 'down', icon: FiAlertCircle, color: 'red' },
    { label: 'Total Revenue', value: '$284,567', change: '+28.4%', trend: 'up', icon: FiDollarSign, color: 'emerald' },
    { label: 'Monthly Revenue', value: '$42,183', change: '+18.9%', trend: 'up', icon: FiBarChart2, color: 'blue' },
    { label: 'Daily Sales', value: '$1,406', change: '+5.2%', trend: 'up', icon: FiTrendingUp, color: 'indigo' },
    { label: 'Weekly Sales', value: '$9,842', change: '+12.7%', trend: 'up', icon: FiTrendingUp, color: 'purple' },
  ]

  const colorMap = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    indigo: 'from-indigo-500 to-indigo-600',
    yellow: 'from-yellow-500 to-yellow-600',
    orange: 'from-orange-500 to-orange-600',
    cyan: 'from-cyan-500 to-cyan-600',
    red: 'from-red-500 to-red-600',
    pink: 'from-pink-500 to-pink-600',
    teal: 'from-teal-500 to-teal-600',
    emerald: 'from-emerald-500 to-emerald-600',
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
    >
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          variants={cardVariants}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-5 border border-gray-100 dark:border-gray-700"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">{stat.value}</p>
            </div>
            <div className={`bg-gradient-to-br ${colorMap[stat.color]} p-3 rounded-xl`}>
              <stat.icon className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3">
            {stat.trend === 'up' ? (
              <FiTrendingUp className="text-green-500" />
            ) : (
              <FiTrendingDown className="text-red-500" />
            )}
            <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
              {stat.change}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">from last month</span>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}

export default StatsCards