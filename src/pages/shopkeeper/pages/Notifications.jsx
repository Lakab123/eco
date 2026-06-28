import { motion } from 'framer-motion'
import { FiBell } from 'react-icons/fi'

const Notifications = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            Notifications
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">View all notifications</p>
        </div>
      </motion.div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 text-center">
        <FiBell className="w-16 h-16 text-amber-500 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Notification Center</h3>
        <p className="text-gray-500 dark:text-gray-400">Stay updated with important notifications</p>
      </div>
    </div>
  )
}

export default Notifications