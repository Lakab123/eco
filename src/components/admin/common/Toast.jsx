import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiCheckCircle, FiXCircle, FiAlertCircle, FiInfo,
  FiX
} from 'react-icons/fi'

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
  const icons = {
    success: FiCheckCircle,
    error: FiXCircle,
    warning: FiAlertCircle,
    info: FiInfo,
  }

  const colors = {
    success: 'bg-green-50 dark:bg-green-900/20 border-green-500 text-green-700 dark:text-green-400',
    error: 'bg-red-50 dark:bg-red-900/20 border-red-500 text-red-700 dark:text-red-400',
    warning: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500 text-yellow-700 dark:text-yellow-400',
    info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 text-blue-700 dark:text-blue-400',
  }

  const Icon = icons[type] || FiInfo

  useEffect(() => {
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [duration, onClose])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -50, scale: 0.9 }}
        className={`flex items-center gap-3 px-4 py-3 rounded-xl border-l-4 shadow-lg ${colors[type]}`}
        role="alert"
      >
        <Icon className="w-5 h-5 flex-shrink-0" />
        <p className="text-sm font-medium flex-1">{message}</p>
        <button
          onClick={onClose}
          className="p-1 hover:bg-black/10 rounded-lg transition-colors"
        >
          <FiX className="w-4 h-4" />
        </button>
      </motion.div>
    </AnimatePresence>
  )
}

export default Toast