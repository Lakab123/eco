import { motion } from 'framer-motion'
import { FiMessageCircle } from 'react-icons/fi'

const Messages = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            Messages
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage customer messages</p>
        </div>
      </motion.div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 text-center">
        <FiMessageCircle className="w-16 h-16 text-amber-500 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Message Center</h3>
        <p className="text-gray-500 dark:text-gray-400">View and reply to customer messages</p>
      </div>
    </div>
  )
}

export default Messages