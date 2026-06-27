import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  FiHome, FiBarChart2, FiShoppingBag, FiPackage, FiGrid, 
  FiUsers, FiUserCheck, FiTruck, FiUserPlus, FiHeadphones,
  FiDollarSign, FiPercent, FiStar, FiBell, FiSettings,
  FiFileText, FiBriefcase, FiPieChart, FiUser, FiLogOut,
  FiShield, FiBookOpen, FiLayers
} from 'react-icons/fi'
import { FaStore, FaUserTie, FaClipboardList } from 'react-icons/fa'
import { useAuth } from '../../../hooks/useAuth'
import { usePermissions } from '../../../hooks/usePermissions'

const Sidebar = ({ isOpen, isMobile, onClose }) => {
  const { logout } = useAuth()
  const { hasPermission } = usePermissions()
  const navigate = useNavigate()

  // const menuItems = [
  //   { path: '/admin/dashboard', icon: FiHome, label: 'Dashboard' },
  //   { path: '/admin/analytics', icon: FiBarChart2, label: 'Analytics' },
  //   { path: '/admin/orders', icon: FiShoppingBag, label: 'Orders' },
  //   { path: '/admin/products', icon: FiPackage, label: 'Products' },
  //   { path: '/admin/categories', icon: FiGrid, label: 'Categories' },
  //   { path: '/admin/customers', icon: FiUsers, label: 'Customers' },
  //   { path: '/admin/shopkeepers', icon: FaStore, label: 'Shopkeepers' },
  //   { path: '/admin/delivery-boys', icon: FiTruck, label: 'Delivery Boys' },
  //   { path: '/admin/managers', icon: FiUserCheck, label: 'Managers' },
  //   { path: '/admin/support-staff', icon: FiHeadphones, label: 'Support Staff' },
  //   { path: '/admin/finance', icon: FiDollarSign, label: 'Finance' },
  //   { path: '/admin/coupons', icon: FiPercent, label: 'Coupons' },
  //   { path: '/admin/reviews', icon: FiStar, label: 'Reviews' },
  //   { path: '/admin/notifications', icon: FiBell, label: 'Notifications' },
  //   { path: '/admin/website-settings', icon: FiSettings, label: 'Website Settings' },
  //   { path: '/admin/cms', icon: FiBookOpen, label: 'CMS Management' },
  //   { path: '/admin/staff', icon: FiUserPlus, label: 'Staff Management' },
  //   { path: '/admin/reports', icon: FiPieChart, label: 'Reports' },
  //   { path: '/admin/profile', icon: FiUser, label: 'Profile' },
  //   { path: '/admin/activity-logs', icon: FiFileText, label: 'Activity Logs' },
  //   { path: '/admin/security', icon: FiShield, label: 'Security Settings' },
  // ]
  const menuItems = [
  { path: '/admin/dashboard', icon: FiHome, label: 'Dashboard' },
  { path: '/admin/analytics', icon: FiBarChart2, label: 'Analytics' },
  { path: '/admin/orders', icon: FiShoppingBag, label: 'Orders' },
  { path: '/admin/products', icon: FiPackage, label: 'Products' },
  { path: '/admin/categories', icon: FiGrid, label: 'Categories' },
  { path: '/admin/customers', icon: FiUsers, label: 'Customers' },
  { path: '/admin/shopkeepers', icon: FaStore, label: 'Shopkeepers' },
  { path: '/admin/delivery-boys', icon: FiTruck, label: 'Delivery Boys' },
  { path: '/admin/managers', icon: FiUserCheck, label: 'Managers' },
  { path: '/admin/support-staff', icon: FiHeadphones, label: 'Support Staff' },
  { path: '/admin/finance', icon: FiDollarSign, label: 'Finance' },
  { path: '/admin/coupons', icon: FiPercent, label: 'Coupons' },
  { path: '/admin/reviews', icon: FiStar, label: 'Reviews' },
  { path: '/admin/notifications', icon: FiBell, label: 'Notifications' },
  { path: '/admin/website-settings', icon: FiSettings, label: 'Website Settings' },
  { path: '/admin/cms', icon: FiBookOpen, label: 'CMS Management' },
  { path: '/admin/staff', icon: FiUserPlus, label: 'Staff Management' },
  { path: '/admin/reports', icon: FiPieChart, label: 'Reports' },
  { path: '/admin/profile', icon: FiUser, label: 'Profile' },
  { path: '/admin/activity-logs', icon: FiFileText, label: 'Activity Logs' },
  { path: '/admin/security', icon: FiShield, label: 'Security Settings' },
]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      <motion.aside
        initial={false}
        animate={{
          width: isOpen ? 256 : 0,
          x: isMobile ? (isOpen ? 0 : -256) : 0
        }}
        transition={{ duration: 0.3 }}
        className="fixed left-0 top-0 h-screen bg-white dark:bg-gray-800 shadow-2xl z-50 overflow-hidden"
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="h-16 flex items-center justify-center px-4 border-b border-gray-200 dark:border-gray-700">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-2"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              {isOpen && (
                <span className="text-xl font-bold text-gray-800 dark:text-white">
                  StoreAdmin
                </span>
              )}
            </motion.div>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto py-4 px-3">
            <div className="space-y-1">
              {menuItems.map((item) => (
                <motion.div
                  key={item.path}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <NavLink
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) => `
                      flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200
                      ${isActive 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25' 
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }
                      ${!isOpen && 'justify-center'}
                    `}
                  >
                    <item.icon className={`w-5 h-5 ${!isOpen && 'w-6 h-6'}`} />
                    {isOpen && (
                      <span className="text-sm font-medium whitespace-nowrap">
                        {item.label}
                      </span>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </div>
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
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
    </>
  )
}

export default Sidebar