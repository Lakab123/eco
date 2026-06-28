import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiMenu, FiSearch, FiBell, FiMessageCircle, 
  FiMoon, FiSun, FiUser, FiChevronDown, FiSettings,
  FiLogOut, FiClock, FiX, FiInfo, FiCheckCircle,
  FiShoppingBag, FiPackage, FiTrendingUp
} from 'react-icons/fi'
import { useShopkeeperAuth } from '../../../../hooks/useShopkeeperAuth'
import { useTheme } from '../../../../hooks/useTheme'
import { useNavigate } from 'react-router-dom'

const ShopkeeperTopNav = ({ toggleSidebar, isSidebarOpen, isMobile }) => {
  const { user, logout, isDemoMode } = useShopkeeperAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [unreadCount, setUnreadCount] = useState(6)
  const [messageCount, setMessageCount] = useState(4)

  const profileRef = useRef(null)
  const notificationRef = useRef(null)
  const searchRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false)
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationOpen(false)
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const notifications = [
    { id: 1, title: 'New Order #ORD-1234', message: 'Customer John Doe placed an order', time: '5 min ago', read: false },
    { id: 2, title: 'Low Stock Alert', message: 'Product "Wireless Headphones" has 5 left', time: '1 hour ago', read: false },
    { id: 3, title: 'New Review Received', message: 'Customer gave 5 stars to your product', time: '2 hours ago', read: false },
    { id: 4, title: 'Offer Expiring Soon', message: 'Flash Sale ends in 2 hours', time: '3 hours ago', read: true },
    { id: 5, title: 'New Customer Follow', message: 'Jane Smith started following your store', time: '5 hours ago', read: true },
  ]

  const profileMenu = [
    { icon: FiShoppingBag, label: 'My Store', path: '/shopkeeper/my-store' },
    { icon: FiUser, label: 'Profile', path: '/shopkeeper/profile' },
    { icon: FiSettings, label: 'Settings', path: '/shopkeeper/settings' },
    { divider: true },
    { icon: FiLogOut, label: 'Logout', action: handleLogout },
  ]

  return (
    <header className="fixed top-0 right-0 left-0 z-40 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-amber-200/30 dark:border-amber-700/30">
      <div className="flex items-center justify-between px-4 h-16">
        {/* Left */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
          >
            <FiMenu className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </motion.button>
          {isMobile && (
            <span className="text-lg font-bold text-gray-800 dark:text-white">Shop Panel</span>
          )}
        </div>

        {/* Search */}
        <div className="flex-1 max-w-xl mx-4 hidden md:block" ref={searchRef}>
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products, orders, customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchOpen(true)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl border border-transparent focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all duration-200 outline-none"
            />
            <AnimatePresence>
              {isSearchOpen && searchQuery && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
                >
                  <div className="p-3">
                    <div className="text-xs text-gray-500 mb-2">Recent Searches</div>
                    <button className="w-full text-left px-3 py-2 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-lg transition-colors flex items-center gap-3">
                      <FiSearch className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">Wireless Headphones</span>
                    </button>
                    <button className="w-full text-left px-3 py-2 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-lg transition-colors flex items-center gap-3">
                      <FiSearch className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">Order #ORD-1234</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Store Status */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium rounded-full"
          >
            <FiCheckCircle className="w-3 h-3" />
            Store Open
          </motion.div>

          {/* Demo Mode Badge */}
          {isDemoMode && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-medium rounded-full"
            >
              <FiInfo className="w-3 h-3" />
              Demo Mode
            </motion.div>
          )}

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
          >
            {theme === 'dark' ? (
              <FiSun className="w-5 h-5 text-yellow-400" />
            ) : (
              <FiMoon className="w-5 h-5 text-gray-600" />
            )}
          </motion.button>

          {/* Messages */}
          <button className="p-2 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors relative">
            <FiMessageCircle className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            {messageCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {messageCount}
              </span>
            )}
          </button>

          {/* Notifications */}
          <div className="relative" ref={notificationRef}>
            <button
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              className="p-2 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors relative"
            >
              <FiBell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {isNotificationOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
                >
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white">Notifications</h3>
                      <p className="text-xs text-gray-500">{unreadCount} unread</p>
                    </div>
                    <button className="text-sm text-amber-600 hover:underline">Mark all read</button>
                  </div>
                  <div className="max-h-96 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-4 hover:bg-amber-50 dark:hover:bg-amber-900/20 cursor-pointer transition-colors ${
                          !notification.read ? 'bg-amber-50 dark:bg-amber-900/20' : ''
                        }`}
                      >
                        <p className="text-sm font-medium text-gray-800 dark:text-white">{notification.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{notification.message}</p>
                        <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-gray-200 dark:border-gray-700">
                    <button className="w-full text-center text-sm text-amber-600 hover:underline font-medium">
                      View all notifications
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-semibold text-sm">
                {user?.name?.charAt(0) || 'S'}
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden md:block">
                {user?.name || 'Shopkeeper'}
              </span>
              <FiChevronDown className="w-3 h-3 text-gray-400" />
            </button>

            <AnimatePresence>
              {isProfileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-56 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden z-50"
                >
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <p className="font-semibold text-gray-800 dark:text-white">{user?.name || 'Shopkeeper'}</p>
                    <p className="text-sm text-gray-500">{user?.email || 'shop@store.com'}</p>
                    <p className="text-xs text-amber-600 mt-1 font-medium">Shopkeeper</p>
                    {isDemoMode && (
                      <p className="text-xs text-yellow-600 mt-1 font-medium">🔓 Demo Mode</p>
                    )}
                  </div>
                  <div className="py-2">
                    {profileMenu.map((item, index) => (
                      item.divider ? (
                        <div key={`divider-${index}`} className="border-t border-gray-200 dark:border-gray-700 my-1" />
                      ) : (
                        <button
                          key={item.label}
                          onClick={item.action || (() => navigate(item.path))}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
                        >
                          <item.icon className="w-4 h-4" />
                          {item.label}
                        </button>
                      )
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  )
}

export default ShopkeeperTopNav