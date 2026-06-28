import { motion } from 'framer-motion'
import StatsCards from '../components/Dashboard/StatsCards'
import QuickActions from '../components/Dashboard/QuickActions'

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            Welcome Back, Shopkeeper! 👋
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Here's what's happening with your store today.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 text-sm font-medium">
            View Store
          </button>
          <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-all duration-200 text-sm font-medium">
            Export Report
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <StatsCards />

      {/* Quick Actions */}
      <QuickActions />
    </div>
  )
}

export default Dashboard