import { motion } from 'framer-motion'
import { 
  FiPackage, FiShoppingBag, FiClock, FiTruck,
  FiCheckCircle, FiXCircle, FiRefreshCw, FiRotateCcw,
  FiUsers, FiUserPlus, FiHeart, FiTrendingUp,
  FiDollarSign, FiCalendar, FiStar, FiMessageSquare
} from 'react-icons/fi'
import { MdOutlineDiscount } from 'react-icons/md'

const StatsCards = () => {
  const stats = [
    { label: 'Total Products', value: '234', change: '+12', icon: FiPackage, color: 'emerald' },
    { label: 'Active Products', value: '189', change: '+8', icon: FiPackage, color: 'green' },
    { label: 'Out of Stock', value: '12', change: '-3', icon: FiPackage, color: 'red' },
    { label: 'Total Orders', value: '1,284', change: '+23%', icon: FiShoppingBag, color: 'blue' },
    { label: 'Pending Orders', value: '34', change: '-5', icon: FiClock, color: 'amber' },
    { label: 'Packed Orders', value: '56', change: '+12', icon: FiPackage, color: 'purple' },
    { label: 'Delivered', value: '1,102', change: '+28%', icon: FiCheckCircle, color: 'green' },
    { label: 'Cancelled', value: '23', change: '-2', icon: FiXCircle, color: 'red' },
    { label: 'Return Requests', value: '12', change: '+4', icon: FiRotateCcw, color: 'orange' },
    { label: 'Active Offers', value: '8', change: '+2', icon: MdOutlineDiscount, color: 'pink' },
    { label: 'Running Ads', value: '5', change: '+1', icon: FiTrendingUp, color: 'purple' },
    { label: 'Running Events', value: '3', change: '+0', icon: FiCalendar, color: 'indigo' },
    { label: 'Total Customers', value: '567', change: '+34', icon: FiUsers, color: 'teal' },
    { label: 'Store Followers', value: '1,234', change: '+56', icon: FiUserPlus, color: 'emerald' },
    { label: 'Wishlist Count', value: '456', change: '+23', icon: FiHeart, color: 'rose' },
    { label: "Today's Revenue", value: '$1,234', change: '+15%', icon: FiDollarSign, color: 'emerald' },
    { label: 'Weekly Revenue', value: '$8,456', change: '+22%', icon: FiTrendingUp, color: 'blue' },
    { label: 'Monthly Revenue', value: '$34,567', change: '+18%', icon: FiCalendar, color: 'purple' },
    { label: 'Store Rating', value: '4.8 ★', change: '+0.2', icon: FiStar, color: 'yellow' },
    { label: 'Store Reviews', value: '234', change: '+12', icon: FiMessageSquare, color: 'teal' },
    { label: 'Conversion Rate', value: '3.8%', change: '+0.5%', icon: FiTrendingUp, color: 'emerald' },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: index * 0.02 }}
          whileHover={{ y: -4 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-5 border border-amber-100 dark:border-amber-800/30"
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
            <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
              {stat.change}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">vs last month</span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default StatsCards