import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FiDollarSign, FiTrendingUp, FiTrendingDown, FiCalendar,
  FiDownload, FiPrinter, FiFilter, FiSearch, FiChevronLeft,
  FiChevronRight, FiArrowUp, FiArrowDown, FiCreditCard,
   FiPieChart
} from 'react-icons/fi'

const Finance = () => {
  const [dateRange, setDateRange] = useState('month')
  const [currentPage, setCurrentPage] = useState(1)

  const transactions = [
    { id: '#TXN001', customer: 'John Doe', amount: 234.50, type: 'Payment', status: 'completed', date: '2024-01-15', method: 'Credit Card' },
    { id: '#TXN002', customer: 'Jane Smith', amount: 189.00, type: 'Refund', status: 'pending', date: '2024-01-15', method: 'PayPal' },
    { id: '#TXN003', customer: 'Robert Johnson', amount: 567.80, type: 'Payment', status: 'completed', date: '2024-01-14', method: 'Bank Transfer' },
    { id: '#TXN004', customer: 'Emily Davis', amount: 345.20, type: 'Withdrawal', status: 'processing', date: '2024-01-14', method: 'Credit Card' },
    { id: '#TXN005', customer: 'Michael Wilson', amount: 432.90, type: 'Payment', status: 'completed', date: '2024-01-13', method: 'PayPal' },
  ]

  const summaryCards = [
    { label: 'Total Revenue', value: '$284,567', change: '+28.4%', trend: 'up', icon: FiDollarSign, color: 'blue' },
    { label: 'Total Expenses', value: '$98,234', change: '+12.3%', trend: 'up', icon: FiTrendingDown, color: 'red' },
    { label: 'Net Profit', value: '$186,333', change: '+35.7%', trend: 'up', icon: FiTrendingUp, color: 'green' },
    { label: 'Pending Payments', value: '$12,456', change: '-5.2%', trend: 'down', icon: FiPieChart, color: 'yellow' },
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
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Finance</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Track revenue, expenses, and transactions</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2">
            <FiDownload className="w-4 h-4" />
            Export
          </button>
          <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2">
            <FiPrinter className="w-4 h-4" />
            Print
          </button>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-5"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{card.label}</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">{card.value}</p>
              </div>
              <div className={`p-3 bg-${card.color}-50 dark:bg-${card.color}-900/20 rounded-xl`}>
                <card.icon className={`w-5 h-5 text-${card.color}-600 dark:text-${card.color}-400`} />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2">
              {card.trend === 'up' ? (
                <FiTrendingUp className="text-green-500" />
              ) : (
                <FiTrendingDown className="text-red-500" />
              )}
              <span className={`text-sm font-medium ${card.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                {card.change}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">vs last month</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Date Range Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4"
      >
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="flex items-center gap-2">
            <FiCalendar className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Date Range:</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {['Today', 'Week', 'Month', 'Quarter', 'Year'].map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range.toLowerCase())}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  dateRange === range.toLowerCase()
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Transactions Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Recent Transactions</h3>
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search transactions..."
              className="pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 transition-all duration-200 outline-none text-sm"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr className="text-left text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                <th className="px-6 py-4 font-medium">Transaction ID</th>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Method</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {transactions.map((transaction, index) => (
                <motion.tr
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-medium text-blue-600 dark:text-blue-400">
                    {transaction.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">{transaction.customer}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-800 dark:text-white">
                    ${transaction.amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      transaction.type === 'Payment'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : transaction.type === 'Refund'
                        ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                    }`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">{transaction.method}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      transaction.status === 'completed'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : transaction.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                    }`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{transaction.date}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Showing 1 to 5 of 24 transactions
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium shadow-lg shadow-blue-500/25">
              1
            </button>
            <button className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors">
              2
            </button>
            <button className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors">
              3
            </button>
            <button className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Finance