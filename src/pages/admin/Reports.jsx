import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FiFileText, FiDownload, FiPrinter, FiCalendar,
  FiTrendingUp, FiTrendingDown, FiDollarSign, FiUsers,
  FiShoppingBag, FiPackage, FiUser, FiTruck
} from 'react-icons/fi'
import { FaFilePdf, FaFileExcel } from 'react-icons/fa'

const Reports = () => {
  const [reportType, setReportType] = useState('sales')
  const [dateRange, setDateRange] = useState('month')

  const reportCards = [
    { label: 'Sales Reports', icon: FiTrendingUp, color: 'blue' },
    { label: 'Revenue Reports', icon: FiDollarSign, color: 'green' },
    { label: 'Customer Reports', icon: FiUsers, color: 'purple' },
    { label: 'Product Reports', icon: FiPackage, color: 'orange' },
    { label: 'Staff Reports', icon: FiUser, color: 'indigo' },
    { label: 'Delivery Reports', icon: FiTruck, color: 'teal' },
  ]

  const recentReports = [
    { name: 'Monthly Sales Report - December 2024', type: 'PDF', date: '2024-12-31', size: '2.4 MB' },
    { name: 'Customer Analytics Q4 2024', type: 'Excel', date: '2024-12-30', size: '3.1 MB' },
    { name: 'Product Performance Report', type: 'PDF', date: '2024-12-29', size: '1.8 MB' },
    { name: 'Staff Attendance Summary', type: 'Excel', date: '2024-12-28', size: '2.2 MB' },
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
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Reports</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Generate and manage reports</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2">
            <FiPrinter className="w-4 h-4" />
            Print
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2">
            <FiDownload className="w-4 h-4" />
            Export All
          </button>
        </div>
      </motion.div>

      {/* Report Types */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {reportCards.map((report, index) => (
          <motion.button
            key={report.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setReportType(report.label.toLowerCase().replace(' ', '_'))}
            className={`p-4 rounded-2xl border-2 transition-all duration-200 ${
              reportType === report.label.toLowerCase().replace(' ', '_')
                ? `border-${report.color}-500 bg-${report.color}-50 dark:bg-${report.color}-900/20`
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <report.icon className={`w-6 h-6 mx-auto text-${report.color}-500`} />
            <p className="text-xs font-medium text-gray-600 dark:text-gray-300 mt-2 text-center">
              {report.label}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Date Range Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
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
          <div className="flex gap-2 ml-auto">
            <input type="date" className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm focus:border-blue-500 outline-none" />
            <span className="text-gray-400 self-center">to</span>
            <input type="date" className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm focus:border-blue-500 outline-none" />
          </div>
        </div>
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Revenue</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">$284,567</p>
          <span className="text-xs text-green-500">+28.4% from last period</span>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Orders</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">12,847</p>
          <span className="text-xs text-green-500">+15.7% from last period</span>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">New Customers</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">1,284</p>
          <span className="text-xs text-green-500">+23.1% from last period</span>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Conversion Rate</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">3.8%</p>
          <span className="text-xs text-green-500">+0.5% from last period</span>
        </div>
      </motion.div>

      {/* Recent Reports */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Recent Reports</h3>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {recentReports.map((report, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  report.type === 'PDF' ? 'bg-red-100 dark:bg-red-900/30' : 'bg-green-100 dark:bg-green-900/30'
                }`}>
                  {report.type === 'PDF' ? (
                    <FaFilePdf className="w-4 h-4 text-red-500" />
                  ) : (
                    <FaFileExcel className="w-4 h-4 text-green-500" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{report.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{report.date} • {report.size}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                  <FiDownload className="w-4 h-4 text-gray-500" />
                </button>
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                  <FiFileText className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Reports