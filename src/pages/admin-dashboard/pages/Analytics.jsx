import { motion } from 'framer-motion'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from 'recharts'
import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiUsers, FiShoppingBag, FiPackage } from 'react-icons/fi'

const Analytics = () => {
  const salesData = [
    { month: 'Jan', sales: 45000, orders: 1200 },
    { month: 'Feb', sales: 52000, orders: 1400 },
    { month: 'Mar', sales: 49000, orders: 1300 },
    { month: 'Apr', sales: 63000, orders: 1600 },
    { month: 'May', sales: 58000, orders: 1500 },
    { month: 'Jun', sales: 71000, orders: 1800 },
    { month: 'Jul', sales: 68000, orders: 1700 },
    { month: 'Aug', sales: 82000, orders: 2000 },
    { month: 'Sep', sales: 76000, orders: 1900 },
    { month: 'Oct', sales: 91000, orders: 2200 },
    { month: 'Nov', sales: 85000, orders: 2100 },
    { month: 'Dec', sales: 98000, orders: 2400 },
  ]

  const orderStatusData = [
    { name: 'Delivered', value: 8547 },
    { name: 'Processing', value: 567 },
    { name: 'Pending', value: 342 },
    { name: 'Dispatched', value: 8234 },
    { name: 'Cancelled', value: 89 },
    { name: 'Returned', value: 47 },
  ]

  const customerGrowth = [
    { month: 'Jan', customers: 5000 },
    { month: 'Feb', customers: 5600 },
    { month: 'Mar', customers: 6200 },
    { month: 'Apr', customers: 7100 },
    { month: 'May', customers: 7800 },
    { month: 'Jun', customers: 8500 },
    { month: 'Jul', customers: 9200 },
    { month: 'Aug', customers: 10200 },
    { month: 'Sep', customers: 11200 },
    { month: 'Oct', customers: 12300 },
    { month: 'Nov', customers: 13500 },
    { month: 'Dec', customers: 14800 },
  ]

  const topCategories = [
    { name: 'Electronics', sales: 2345 },
    { name: 'Fashion', sales: 1876 },
    { name: 'Home Decor', sales: 1567 },
    { name: 'Beauty', sales: 1234 },
    { name: 'Sports', sales: 987 },
  ]

  const COLORS = ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444']

  const summaryCards = [
    { label: 'Total Revenue', value: '$924,567', change: '+28.4%', trend: 'up', icon: FiDollarSign },
    { label: 'Total Orders', value: '24,847', change: '+15.7%', trend: 'up', icon: FiShoppingBag },
    { label: 'Total Customers', value: '14,800', change: '+22.3%', trend: 'up', icon: FiUsers },
    { label: 'Conversion Rate', value: '3.8%', change: '+0.5%', trend: 'up', icon: FiPackage },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Analytics
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Track your store performance and growth</p>
        </div>
        <select className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
          <option>Last 30 Days</option>
          <option>Last 90 Days</option>
          <option>Last 6 Months</option>
          <option>Last Year</option>
        </select>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-5"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{card.label}</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">{card.value}</p>
              </div>
              <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                <card.icon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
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

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Sales Performance</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="sales" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
                <Line type="monotone" dataKey="orders" stroke="#3B82F6" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Order Status */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Order Status Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {orderStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Customer Growth */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Customer Growth</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={customerGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip />
                <Line type="monotone" dataKey="customers" stroke="#8B5CF6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Top Categories */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Top Categories</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topCategories} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis type="number" stroke="#9CA3AF" />
                <YAxis dataKey="name" type="category" stroke="#9CA3AF" />
                <Tooltip />
                <Bar dataKey="sales" fill="#10B981" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Analytics