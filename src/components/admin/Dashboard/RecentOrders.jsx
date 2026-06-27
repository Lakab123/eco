import { motion } from 'framer-motion'
import { FiEye, FiMoreVertical } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

const RecentOrders = () => {
  const navigate = useNavigate()
  
  const orders = [
    { id: '#12345', customer: 'John Doe', amount: '$234.50', status: 'Delivered', date: '2024-01-15' },
    { id: '#12346', customer: 'Jane Smith', amount: '$189.00', status: 'Processing', date: '2024-01-15' },
    { id: '#12347', customer: 'Robert Johnson', amount: '$567.80', status: 'Pending', date: '2024-01-14' },
    { id: '#12348', customer: 'Emily Davis', amount: '$345.20', status: 'Dispatched', date: '2024-01-14' },
    { id: '#12349', customer: 'Michael Wilson', amount: '$432.90', status: 'Delivered', date: '2024-01-13' },
  ]

  const statusColors = {
    Delivered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    Processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    Pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    Dispatched: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Recent Orders</h3>
        <button 
          onClick={() => navigate('/admin/orders')}
          className="text-sm text-blue-600 hover:underline font-medium"
        >
          View All
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              <th className="pb-3 font-medium">Order ID</th>
              <th className="pb-3 font-medium">Customer</th>
              <th className="pb-3 font-medium">Amount</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {orders.map((order, index) => (
              <motion.tr
                key={order.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <td className="py-3 text-sm font-medium text-gray-800 dark:text-white">{order.id}</td>
                <td className="py-3 text-sm text-gray-600 dark:text-gray-300">{order.customer}</td>
                <td className="py-3 text-sm font-semibold text-gray-800 dark:text-white">{order.amount}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-3 text-sm text-gray-500 dark:text-gray-400">{order.date}</td>
                <td className="py-3">
                  <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <FiEye className="w-4 h-4 text-gray-500" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

export default RecentOrders