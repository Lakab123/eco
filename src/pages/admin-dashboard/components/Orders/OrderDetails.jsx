import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiX, FiUser, FiMail, FiPhone, FiMapPin, FiPackage,
  FiDollarSign, FiCalendar, FiClock, FiTruck, FiCheckCircle,
  FiPrinter, FiDownload, FiEdit, FiRefreshCw, FiRotateCcw
} from 'react-icons/fi'

const OrderDetails = ({ order, isOpen, onClose }) => {
  if (!order) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 bg-white dark:bg-slate-800 p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Order Details</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Order #{order.id}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                    <FiPrinter className="w-4 h-4 text-gray-500" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                    <FiDownload className="w-4 h-4 text-gray-500" />
                  </button>
                  <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                    <FiX className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Status Update */}
                <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FiEdit className="w-5 h-5 text-emerald-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Update Order Status</span>
                  </div>
                  <select className="px-4 py-2 bg-white dark:bg-slate-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:border-emerald-500 outline-none">
                    <option>Processing</option>
                    <option>Packed</option>
                    <option>Dispatched</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Customer Info */}
                  <div className="bg-gray-50 dark:bg-slate-700/50 rounded-xl p-4">
                    <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Customer Information</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <FiUser className="w-4 h-4" />
                        <span>{order.customer}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <FiMail className="w-4 h-4" />
                        <span>{order.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <FiPhone className="w-4 h-4" />
                        <span>+1 234 567 890</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <FiMapPin className="w-4 h-4" />
                        <span>123 Main St, New York, NY 10001</span>
                      </div>
                    </div>
                  </div>

                  {/* Order Info */}
                  <div className="bg-gray-50 dark:bg-slate-700/50 rounded-xl p-4">
                    <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Order Information</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <FiCalendar className="w-4 h-4" />
                        <span>Order Date: {order.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <FiDollarSign className="w-4 h-4" />
                        <span>Total Amount: ${order.amount.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <FiPackage className="w-4 h-4" />
                        <span>Items: {order.items}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <FiTruck className="w-4 h-4" />
                        <span>Delivery: {order.delivery}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Order Items</h3>
                  <div className="bg-gray-50 dark:bg-slate-700/50 rounded-xl overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-100 dark:bg-slate-600/50">
                        <tr className="text-left text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          <th className="px-4 py-3 font-medium">Product</th>
                          <th className="px-4 py-3 font-medium">Quantity</th>
                          <th className="px-4 py-3 font-medium">Price</th>
                          <th className="px-4 py-3 font-medium text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                        {[1, 2, 3].map((item) => (
                          <tr key={item}>
                            <td className="px-4 py-3 text-sm text-gray-800 dark:text-white">Product {item}</td>
                            <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">1</td>
                            <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">$49.99</td>
                            <td className="px-4 py-3 text-sm font-semibold text-gray-800 dark:text-white text-right">$49.99</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-gray-100 dark:bg-slate-600/50">
                        <tr>
                          <td colSpan="3" className="px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 text-right">Subtotal</td>
                          <td className="px-4 py-3 text-sm font-semibold text-gray-800 dark:text-white text-right">$149.97</td>
                        </tr>
                        <tr>
                          <td colSpan="3" className="px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 text-right">Shipping</td>
                          <td className="px-4 py-3 text-sm font-semibold text-gray-800 dark:text-white text-right">$5.00</td>
                        </tr>
                        <tr>
                          <td colSpan="3" className="px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 text-right">Tax</td>
                          <td className="px-4 py-3 text-sm font-semibold text-gray-800 dark:text-white text-right">$12.53</td>
                        </tr>
                        <tr>
                          <td colSpan="3" className="px-4 py-3 text-base font-bold text-gray-800 dark:text-white text-right">Total</td>
                          <td className="px-4 py-3 text-base font-bold text-gray-800 dark:text-white text-right">$167.50</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button className="px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors flex items-center gap-2">
                    <FiCheckCircle className="w-4 h-4" />
                    Mark Delivered
                  </button>
                  <button className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors flex items-center gap-2">
                    <FiTruck className="w-4 h-4" />
                    Assign Delivery
                  </button>
                  <button className="px-4 py-2 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition-colors flex items-center gap-2">
                    <FiRefreshCw className="w-4 h-4" />
                    Track Order
                  </button>
                  <button className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors flex items-center gap-2 ml-auto">
                    <FiRotateCcw className="w-4 h-4" />
                    Cancel Order
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default OrderDetails