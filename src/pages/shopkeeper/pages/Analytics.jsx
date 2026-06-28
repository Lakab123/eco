import { motion } from 'framer-motion'
import { FiBarChart2 } from 'react-icons/fi'

const Analytics = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            Analytics
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Track your store performance</p>
        </div>
      </motion.div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 text-center">
        <FiBarChart2 className="w-16 h-16 text-amber-500 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Store Analytics</h3>
        <p className="text-gray-500 dark:text-gray-400">View detailed analytics about your store</p>
      </div>
    </div>
  )
}

export default Analytics