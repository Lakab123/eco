import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiBell, FiCheck, FiX, FiTrash2, FiFilter,
  FiShoppingBag, FiUser, FiPackage, FiTruck,
  FiDollarSign, FiAlertCircle, FiChevronLeft,
  FiChevronRight, FiCheckCircle
} from 'react-icons/fi'

const Notifications = () => {
  const [filterType, setFilterType] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)

  const notifications = [
    { id: 1, type: 'order', title: 'New Order #12345', message: 'John Doe placed a new order worth $234.50', time: '5 min ago', read: false, icon: FiShoppingBag, color: 'blue' },
    { id: 2, type: 'stock', title: 'Low Stock Alert', message: 'Product "Wireless Headphones" is running low (5 left)', time: '1 hour ago', read: false, icon: FiPackage, color: 'red' },
    { id: 3, type: 'user', title: 'New User Registration', message: 'Jane Smith created a new account', time: '2 hours ago', read: false, icon: FiUser, color: 'green' },
    { id: 4, type: 'payment', title: 'Payment Received', message: 'Payment of $567.80 received from Robert Johnson', time: '3 hours ago', read: true, icon: FiDollarSign, color: 'purple' },
    { id: 5, type: 'delivery', title: 'Delivery Update', message: 'Order #12346 has been dispatched', time: '5 hours ago', read: true, icon: FiTruck, color: 'orange' },
    { id: 6, type: 'system', title: 'System Maintenance', message: 'Scheduled maintenance on Jan 20, 2024 at 2:00 AM', time: '1 day ago', read: true, icon: FiAlertCircle, color: 'yellow' },
  ]

  const filteredNotifications = notifications.filter(n => {
    return filterType === 'all' || n.type === filterType
  })

  const itemsPerPage = 5
  const totalPages = Math.ceil(filteredNotifications.length / itemsPerPage)
  const currentNotifications = filteredNotifications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const types = [
    { id: 'all', label: 'All' },
    { id: 'order', label: 'Orders' },
    { id: 'stock', label: 'Stock' },
    { id: 'user', label: 'Users' },
    { id: 'payment', label: 'Payments' },
    { id: 'delivery', label: 'Delivery' },
    { id: 'system', label: 'System' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Notifications</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">View and manage all notifications</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2 text-sm">
            <FiCheckCircle className="w-4 h-4" />
            Mark All Read
          </button>
          <button className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors flex items-center gap-2 text-sm">
            <FiTrash2 className="w-4 h-4" />
            Clear All
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">Total</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{notifications.length}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">Unread</p>
          <p className="text-2xl font-bold text-blue-600">{notifications.filter(n => !n.read).length}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">Read</p>
          <p className="text-2xl font-bold text-green-600">{notifications.filter(n => n.read).length}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">New Today</p>
          <p className="text-2xl font-bold text-purple-600">{notifications.filter(n => n.time.includes('min') || n.time.includes('hour')).length}</p>
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
      >
        <div className="flex flex-wrap gap-2">
          {types.map((type) => (
            <button
              key={type.id}
              onClick={() => setFilterType(type.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                filterType === type.id
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Notifications List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="space-y-3"
      >
        <AnimatePresence>
          {currentNotifications.map((notification, index) => {
            const Icon = notification.icon
            const colorMap = {
              blue: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
              red: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
              green: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
              purple: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
              orange: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
              yellow: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
            }
            return (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 hover:shadow-xl transition-all duration-200 ${
                  !notification.read ? 'border-l-4 border-blue-500' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-xl ${colorMap[notification.color]}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="font-semibold text-gray-800 dark:text-white">{notification.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{notification.message}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                          {notification.time}
                        </span>
                        {!notification.read && (
                          <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      {!notification.read && (
                        <button className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                          <FiCheck className="w-3 h-3" />
                          Mark as read
                        </button>
                      )}
                      <button className="text-xs text-red-600 hover:underline flex items-center gap-1">
                        <FiTrash2 className="w-3 h-3" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {/* Pagination */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredNotifications.length)} of {filteredNotifications.length} notifications
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <FiChevronLeft className="w-4 h-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                currentPage === page
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <FiChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Notifications