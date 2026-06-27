import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiPlus, FiSearch, FiEdit, FiTrash2, FiTag, FiPercent,
  FiDollarSign, FiCalendar, FiClock, FiChevronLeft,
  FiChevronRight, FiCopy, FiEye, FiUsers, FiShoppingBag
} from 'react-icons/fi'

const Coupons = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [showAddModal, setShowAddModal] = useState(false)

  const coupons = [
    { id: 1, code: 'SAVE20', type: 'percentage', value: 20, minPurchase: 50, maxDiscount: 100, used: 234, total: 500, status: 'active', expiry: '2024-12-31' },
    { id: 2, code: 'FLASH10', type: 'percentage', value: 10, minPurchase: 0, maxDiscount: 50, used: 567, total: 1000, status: 'active', expiry: '2024-06-30' },
    { id: 3, code: 'WELCOME50', type: 'fixed', value: 50, minPurchase: 100, maxDiscount: 50, used: 89, total: 200, status: 'inactive', expiry: '2024-03-15' },
    { id: 4, code: 'FREESHIP', type: 'free_shipping', value: 0, minPurchase: 75, maxDiscount: 0, used: 345, total: 600, status: 'active', expiry: '2024-09-30' },
    { id: 5, code: 'BOGO50', type: 'percentage', value: 50, minPurchase: 30, maxDiscount: 200, used: 123, total: 300, status: 'expired', expiry: '2024-01-01' },
  ]

  const filteredCoupons = coupons.filter(coupon => {
    const matchesSearch = coupon.code.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || coupon.type === filterType
    return matchesSearch && matchesType
  })

  const itemsPerPage = 5
  const totalPages = Math.ceil(filteredCoupons.length / itemsPerPage)
  const currentCoupons = filteredCoupons.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Coupons</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Create and manage promotional coupons</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2"
        >
          <FiPlus className="w-4 h-4" />
          Create Coupon
        </button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Coupons</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{coupons.length}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">Active</p>
          <p className="text-2xl font-bold text-green-600">{coupons.filter(c => c.status === 'active').length}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Used</p>
          <p className="text-2xl font-bold text-blue-600">{coupons.reduce((sum, c) => sum + c.used, 0)}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">Usage Rate</p>
          <p className="text-2xl font-bold text-purple-600">
            {Math.round((coupons.reduce((sum, c) => sum + c.used, 0) / coupons.reduce((sum, c) => sum + c.total, 0)) * 100)}%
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
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search coupons by code..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 transition-all duration-200 outline-none"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Percentage', 'Fixed', 'Free Shipping'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type.toLowerCase())}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  filterType === type.toLowerCase()
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {currentCoupons.map((coupon, index) => (
          <motion.div
            key={coupon.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -4 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <div className={`p-6 ${
              coupon.status === 'active' 
                ? 'border-l-4 border-green-500' 
                : coupon.status === 'expired'
                ? 'border-l-4 border-red-500'
                : 'border-l-4 border-gray-400'
            }`}>
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <FiTag className="w-5 h-5 text-blue-500" />
                    <span className="text-xl font-bold text-gray-800 dark:text-white">{coupon.code}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {coupon.type === 'percentage' ? `${coupon.value}%` : 
                       coupon.type === 'fixed' ? `$${coupon.value}` :
                       'Free Shipping'}
                    </span>
                    {coupon.maxDiscount > 0 && (
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        (Max ${coupon.maxDiscount})
                      </span>
                    )}
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  coupon.status === 'active'
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : coupon.status === 'expired'
                    ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-700/30 dark:text-gray-400'
                }`}>
                  {coupon.status}
                </span>
              </div>

              <div className="mt-4 space-y-2">
                {coupon.minPurchase > 0 && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <FiShoppingBag className="w-4 h-4" />
                    Min Purchase: ${coupon.minPurchase}
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <FiUsers className="w-4 h-4" />
                  Used: {coupon.used} / {coupon.total}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <FiCalendar className="w-4 h-4" />
                  Expires: {coupon.expiry}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <FiEdit className="w-4 h-4 text-blue-500" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <FiCopy className="w-4 h-4 text-purple-500" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <FiTrash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {Math.round((coupon.used / coupon.total) * 100)}% used
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredCoupons.length)} of {filteredCoupons.length} coupons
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

export default Coupons