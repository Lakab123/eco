import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  FiHome, FiBarChart2, FiShoppingBag, FiPackage, FiGrid,
  FiUsers, FiStar, FiPieChart, FiBell, FiHeadphones,
  FiAlertCircle, FiPercent, FiTrendingUp, FiRefreshCw,
  FiRotateCcw, FiAlertTriangle, FiMessageCircle, FiCalendar,
  FiCheckSquare, FiUser, FiLogOut, FiGift, FiTruck,
  FiClock, FiDollarSign, FiFolder
} from 'react-icons/fi'
import { RiCoupon3Line } from 'react-icons/ri'
import { MdDiscount } from 'react-icons/md'
import { useAdminAuth } from '../../../../hooks/useAdminAuth'

const AdminSidebar = ({ isOpen, isMobile, onClose }) => {
  const { logout } = useAdminAuth()
  const navigate = useNavigate()

  const menuItems = [
    { path: '/admin-dashboard/dashboard', icon: FiHome, label: 'Dashboard', color: 'emerald' },
    { path: '/admin-dashboard/analytics', icon: FiBarChart2, label: 'Analytics', color: 'blue' },
    { path: '/admin-dashboard/orders', icon: FiShoppingBag, label: 'Orders', color: 'purple' },
    { path: '/admin-dashboard/products', icon: FiPackage, label: 'Products', color: 'teal' },
    { path: '/admin-dashboard/categories', icon: FiGrid, label: 'Categories', color: 'cyan' },
    { path: '/admin-dashboard/customers', icon: FiUsers, label: 'Customers', color: 'indigo' },
    { path: '/admin-dashboard/reviews', icon: FiStar, label: 'Reviews', color: 'yellow' },
    { path: '/admin-dashboard/inventory', icon: FiAlertCircle, label: 'Inventory Monitor', color: 'orange' },
    { path: '/admin-dashboard/promotions', icon: FiTrendingUp, label: 'Promotions', color: 'pink' },
    { path: '/admin-dashboard/coupons', icon: RiCoupon3Line, label: 'Coupons', color: 'rose' },
    { path: '/admin-dashboard/refunds', icon: FiRefreshCw, label: 'Refund Requests', color: 'red' },
    { path: '/admin-dashboard/returns', icon: FiRotateCcw, label: 'Return Requests', color: 'amber' },
    { path: '/admin-dashboard/disputes', icon: FiAlertTriangle, label: 'Disputes', color: 'red' },
    { path: '/admin-dashboard/chat', icon: FiMessageCircle, label: 'Live Chat', color: 'blue' },
    { path: '/admin-dashboard/calendar', icon: FiCalendar, label: 'Calendar', color: 'emerald' },
    { path: '/admin-dashboard/tasks', icon: FiCheckSquare, label: 'Tasks', color: 'purple' },
    { path: '/admin-dashboard/reports', icon: FiPieChart, label: 'Reports', color: 'indigo' },
    { path: '/admin-dashboard/notifications', icon: FiBell, label: 'Notifications', color: 'yellow' },
    { path: '/admin-dashboard/support', icon: FiHeadphones, label: 'Support Center', color: 'teal' },
    { path: '/admin-dashboard/profile', icon: FiUser, label: 'Profile', color: 'emerald' },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <motion.aside
      initial={false}
      animate={{
        width: isOpen ? 280 : 0,
        x: isMobile ? (isOpen ? 0 : -280) : 0
      }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 top-0 h-screen bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl shadow-2xl z-50 overflow-hidden border-r border-gray-200/50 dark:border-gray-700/50"
    >
      <div className="h-full flex flex-col">
        {/* Logo */}
        <div className="h-20 flex items-center justify-center px-4 border-b border-gray-200/50 dark:border-gray-700/50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            {isOpen && (
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Admin Panel
                </span>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 -mt-0.5">Enterprise Dashboard</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 scrollbar-hide">
          <div className="space-y-1">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.02 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <NavLink
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200
                    ${isActive 
                      ? `bg-gradient-to-r from-${item.color}-500 to-${item.color}-600 text-white shadow-lg shadow-${item.color}-500/25` 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }
                    ${!isOpen && 'justify-center'}
                  `}
                >
                  {({ isActive }) => (
                    <>
                      <item.icon className={`w-5 h-5 ${!isOpen && 'w-6 h-6'}`} />
                      {isOpen && (
                        <span className="text-sm font-medium whitespace-nowrap">
                          {item.label}
                        </span>
                      )}
                      {isActive && isOpen && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="ml-auto w-1.5 h-6 bg-white rounded-full"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </div>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
          >
            <FiLogOut className="w-5 h-5" />
            {isOpen && <span className="text-sm font-medium">Logout</span>}
          </motion.button>
        </div>
      </div>
    </motion.aside>
  )
}

export default AdminSidebar