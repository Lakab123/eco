import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  FiHome, FiShoppingBag, FiPackage, FiGrid, FiUsers,
  FiTrendingUp, FiCalendar, FiGift, FiStar, FiBox,
  FiPieChart, FiFileText, FiPercent, FiMessageCircle,
  FiBell, FiUser, FiSettings, FiLogOut, FiLayout,
  FiBarChart2, FiShoppingCart, FiTag, FiVideo,
  FiAnchor, FiHeart, FiTruck
} from 'react-icons/fi'
import { MdStorefront, MdDesignServices } from 'react-icons/md'
import { useShopkeeperAuth } from '../../../../hooks/useShopkeeperAuth'

const ShopkeeperSidebar = ({ isOpen, isMobile, onClose }) => {
  const { logout } = useShopkeeperAuth()
  const navigate = useNavigate()

  const menuItems = [
    { path: '/shopkeeper/dashboard', icon: FiHome, label: 'Dashboard', color: 'amber' },
    { path: '/shopkeeper/my-store', icon: MdStorefront, label: 'My Store', color: 'orange' },
    { path: '/shopkeeper/store-designer', icon: MdDesignServices, label: 'Store Designer', color: 'rose' },
    { path: '/shopkeeper/products', icon: FiPackage, label: 'Products', color: 'emerald' },
    { path: '/shopkeeper/categories', icon: FiGrid, label: 'Categories', color: 'teal' },
    { path: '/shopkeeper/orders', icon: FiShoppingBag, label: 'Orders', color: 'blue' },
    { path: '/shopkeeper/customers', icon: FiUsers, label: 'Customers', color: 'indigo' },
    { path: '/shopkeeper/ads', icon: FiTrendingUp, label: 'Ads Manager', color: 'purple' },
    { path: '/shopkeeper/events', icon: FiCalendar, label: 'Events Manager', color: 'pink' },
    { path: '/shopkeeper/offers', icon: FiGift, label: 'Offers Manager', color: 'red' },
    { path: '/shopkeeper/reviews', icon: FiStar, label: 'Reviews', color: 'yellow' },
    { path: '/shopkeeper/inventory', icon: FiBox, label: 'Inventory', color: 'cyan' },
    { path: '/shopkeeper/analytics', icon: FiBarChart2, label: 'Analytics', color: 'violet' },
    { path: '/shopkeeper/reports', icon: FiFileText, label: 'Reports', color: 'slate' },
    { path: '/shopkeeper/coupons', icon: FiPercent, label: 'Coupons', color: 'rose' },
    { path: '/shopkeeper/messages', icon: FiMessageCircle, label: 'Messages', color: 'blue' },
    { path: '/shopkeeper/notifications', icon: FiBell, label: 'Notifications', color: 'amber' },
    { path: '/shopkeeper/profile', icon: FiUser, label: 'Profile', color: 'emerald' },
    { path: '/shopkeeper/settings', icon: FiSettings, label: 'Settings', color: 'gray' },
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
      className="fixed left-0 top-0 h-screen bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl shadow-2xl z-50 overflow-hidden border-r border-amber-200/30 dark:border-amber-700/30"
    >
      <div className="h-full flex flex-col">
        {/* Logo */}
        <div className="h-20 flex items-center justify-center px-4 border-b border-amber-200/30 dark:border-amber-700/30">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            {isOpen && (
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  Shop Panel
                </span>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 -mt-0.5">Seller Dashboard</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Menu */}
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
                      : 'text-gray-600 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-amber-900/20'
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

        {/* Logout */}
        <div className="p-4 border-t border-amber-200/30 dark:border-amber-700/30">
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

export default ShopkeeperSidebar