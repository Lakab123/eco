import { motion } from 'framer-motion'
import { FiTrendingUp, FiPlus } from 'react-icons/fi'

const AdsManager = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            Ads Manager
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Create and manage your sponsored ads</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2">
          <FiPlus className="w-4 h-4" />
          Create Ad
        </button>
      </motion.div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 text-center">
        <FiTrendingUp className="w-16 h-16 text-amber-500 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Ad Management</h3>
        <p className="text-gray-500 dark:text-gray-400">Create and monitor your advertising campaigns</p>
      </div>
    </div>
  )
}

export default AdsManager