import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiSearch, FiFilter, FiCalendar, FiUser, FiActivity,
  FiChevronLeft, FiChevronRight, FiDownload,
  FiRefreshCw, FiClock, FiEye, FiEdit, FiTrash2,
  FiPlus, FiLogIn, FiLogOut, FiSettings, FiPackage,
  FiUserPlus, FiUserX, FiDollarSign, FiShoppingBag
} from 'react-icons/fi'

const ActivityLogs = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterAction, setFilterAction] = useState('all')
  const [filterUser, setFilterUser] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)

  const logs = [
    { id: 1, user: 'John Doe', action: 'Login', details: 'User logged in successfully', ip: '192.168.1.1', timestamp: '2024-01-15 14:30:25', icon: FiLogIn, color: 'green' },
    { id: 2, user: 'Admin', action: 'Create Product', details: 'Added new product "Wireless Headphones"', ip: '192.168.1.2', timestamp: '2024-01-15 13:45:12', icon: FiPlus, color: 'blue' },
    { id: 3, user: 'Jane Smith', action: 'Update Order', details: 'Updated order #12345 status to Delivered', ip: '192.168.1.3', timestamp: '2024-01-15 12:20:08', icon: FiEdit, color: 'purple' },
    { id: 4, user: 'Admin', action: 'Settings Change', details: 'Updated store settings and payment gateway', ip: '192.168.1.1', timestamp: '2024-01-15 11:15:45', icon: FiSettings, color: 'orange' },
    { id: 5, user: 'Michael Wilson', action: 'Delete User', details: 'Deleted user account with ID #1234', ip: '192.168.1.4', timestamp: '2024-01-15 10:00:30', icon: FiUserX, color: 'red' },
    { id: 6, user: 'Emily Davis', action: 'Create Coupon', details: 'Created new coupon "SAVE20"', ip: '192.168.1.5', timestamp: '2024-01-15 09:30:15', icon: FiPlus, color: 'blue' },
    { id: 7, user: 'Robert Johnson', action: 'Logout', details: 'User logged out successfully', ip: '192.168.1.6', timestamp: '2024-01-15 09:00:00', icon: FiLogOut, color: 'gray' },
    { id: 8, user: 'Admin', action: 'Update Product', details: 'Updated product "Gaming Keyboard" price', ip: '192.168.1.1', timestamp: '2024-01-14 17:45:30', icon: FiEdit, color: 'purple' },
  ]

  const actions = ['All', 'Login', 'Logout', 'Create Product', 'Update Product', 'Delete Product', 'Update Order', 'Create User', 'Delete User', 'Settings Change', 'Create Coupon']

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.ip.includes(searchTerm)
    const matchesAction = filterAction === 'all' || log.action === filterAction
    const matchesUser = filterUser === 'all' || log.user === filterUser
    return matchesSearch && matchesAction && matchesUser
  })

  const itemsPerPage = 5
  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage)
  const currentLogs = filteredLogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const uniqueUsers = ['All', ...new Set(logs.map(log => log.user))]

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Activity Logs</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Track all user activities and system events</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2 text-sm">
            <FiRefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2 text-sm">
            <FiDownload className="w-4 h-4" />
            Export Logs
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
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Activities</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{logs.length}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">Today</p>
          <p className="text-2xl font-bold text-blue-600">{logs.filter(log => log.timestamp.includes('2024-01-15')).length}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">Unique Users</p>
          <p className="text-2xl font-bold text-purple-600">{new Set(logs.map(log => log.user)).size}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">Most Active</p>
          <p className="text-xl font-bold text-green-600 truncate">
            {Object.entries(logs.reduce((acc, log) => {
              acc[log.user] = (acc[log.user] || 0) + 1
              return acc
            }, {})).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'}
          </p>
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search logs by user, action, details, or IP..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 transition-all duration-200 outline-none"
              />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex flex-wrap gap-2 flex-1">
              <span className="text-sm text-gray-500 dark:text-gray-400 self-center">Action:</span>
              {actions.map((action) => (
                <button
                  key={action}
                  onClick={() => setFilterAction(action)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                    filterAction === action
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {action}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <span className="text-sm text-gray-500 dark:text-gray-400 self-center">User:</span>
              <select
                value={filterUser}
                onChange={(e) => setFilterUser(e.target.value)}
                className="px-3 py-1.5 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 transition-all duration-200 outline-none text-sm"
              >
                {uniqueUsers.map((user) => (
                  <option key={user} value={user}>{user}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Activity Logs Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr className="text-left text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                <th className="px-6 py-4 font-medium">User</th>
                <th className="px-6 py-4 font-medium">Action</th>
                <th className="px-6 py-4 font-medium">Details</th>
                <th className="px-6 py-4 font-medium">IP Address</th>
                <th className="px-6 py-4 font-medium">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              <AnimatePresence>
                {currentLogs.map((log, index) => {
                  const Icon = log.icon
                  const colorMap = {
                    green: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
                    blue: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
                    purple: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
                    orange: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
                    red: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
                    gray: 'bg-gray-100 text-gray-700 dark:bg-gray-700/30 dark:text-gray-400',
                  }
                  return (
                    <motion.tr
                      key={log.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <FiUser className="w-4 h-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-800 dark:text-white">{log.user}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className={`p-1.5 rounded-lg ${colorMap[log.color]}`}>
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-300">{log.action}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600 dark:text-gray-300">{log.details}</span>
                      </td>
                      <td className="px-6 py-4">
                        <code className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs font-mono text-gray-600 dark:text-gray-300">
                          {log.ip}
                        </code>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <FiClock className="w-3 h-3 text-gray-400" />
                          <span className="text-sm text-gray-500 dark:text-gray-400">{log.timestamp}</span>
                        </div>
                      </td>
                    </motion.tr>
                  )
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredLogs.length)} of {filteredLogs.length} logs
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
      </motion.div>
    </div>
  )
}

export default ActivityLogs