import { motion } from 'framer-motion'
import { 
  FiShoppingBag, FiClock, FiPackage, FiTruck,
  FiCheckCircle, FiXCircle, FiRefreshCw, FiRotateCcw,
  FiUsers, FiUserPlus, FiBox, FiAlertCircle,
  FiDollarSign, FiTrendingUp, FiCalendar
} from 'react-icons/fi'
import { MdOutlineDiscount } from 'react-icons/md'

const StatsCards = () => {
  const stats = [
    { label: 'Total Orders', value: '12,847', change: '+15.7%', icon: FiShoppingBag, color: 'emerald', trend: 'up' },
    { label: 'Pending Orders', value: '342', change: '-5.2%', icon: FiClock, color: 'amber', trend: 'down' },
    { label: 'Processing Orders', value: '567', change: '+3.8%', icon: FiPackage, color: 'blue', trend: 'up' },
    { label: 'Packed Orders', value: '234', change: '+12.3%', icon: FiBox, color: 'purple', trend: 'up' },
    { label: 'Dispatched Orders', value: '8,234', change: '+18.4%', icon: FiTruck, color: 'cyan', trend: 'up' },
    { label: 'Delivered Orders', value: '3,154', change: '+22.1%', icon: FiCheckCircle, color: 'green', trend: 'up' },
    { label: 'Cancelled Orders', value: '89', change: '-2.3%', icon: FiXCircle, color: 'red', trend: 'down' },
    { label: 'Return Requests', value: '47', change: '+1.8%', icon: FiRotateCcw, color: 'orange', trend: 'up' },
    { label: 'Refund Requests', value: '23', change: '+3.2%', icon: FiRefreshCw, color: 'rose', trend: 'up' },
    { label: 'Active Customers', value: '18,234', change: '+8.3%', icon: FiUsers, color: 'teal', trend: 'up' },
    { label: 'New Customers', value: '1,284', change: '+23.1%', icon: FiUserPlus, color: 'indigo', trend: 'up' },
    { label: 'Products Available', value: '5,891', change: '+6.7%', icon: FiPackage, color: 'emerald', trend: 'up' },
    { label: 'Low Stock Products', value: '124', change: '+15.3%', icon: FiAlertCircle, color: 'amber', trend: 'down' },
    { label: 'Out Of Stock', value: '45', change: '+8.7%', icon: FiAlertCircle, color: 'red', trend: 'down' },
    { label: 'Coupons Active', value: '12', change: '+4.2%', icon: MdOutlineDiscount, color: 'purple', trend: 'up' },
    { label: 'Today\'s Sales', value: '$1,406', change: '+5.2%', icon: FiDollarSign, color: 'green', trend: 'up' },
    { label: 'Weekly Sales', value: '$9,842', change: '+12.7%', icon: FiTrendingUp, color: 'blue', trend: 'up' },
    { label: 'Monthly Sales', value: '$42,183', change: '+18.9%', icon: FiCalendar, color: 'emerald', trend: 'up' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.02 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        type: 'spring',
        stiffness: 300,
        damping: 20
      }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
    >
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          variants={cardVariants}
          whileHover={{ 
            y: -4,
            transition: { duration: 0.2 }
          }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow p-5 border border-gray-100 dark:border-gray-700"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">{stat.value}</p>
            </div>
            <div className={`p-3 rounded-xl bg-${stat.color}-100 dark:bg-${stat.color}-900/20`}>
              <stat.icon className={`w-5 h-5 text-${stat.color}-600 dark:text-${stat.color}-400`} />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3">
            <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
              {stat.change}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">vs last month</span>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}

export default StatsCards