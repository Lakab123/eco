import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiMenu, FiSearch, FiBell, FiMessageCircle, FiCalendar,
  FiMoon, FiSun, FiUser, FiChevronDown, FiSettings,
  FiLogOut, FiClock, FiActivity, FiX, FiUserCheck,
  FiMail, FiPhone, FiVideo, FiImage, FiSmile, FiInfo
} from 'react-icons/fi'
import { useAdminAuth } from '../../../../hooks/useAdminAuth'
import { useTheme } from '../../../../hooks/useTheme'
import { useNavigate } from 'react-router-dom'

const AdminTopNav = ({ toggleSidebar, isSidebarOpen, isMobile }) => {
  const { user, logout, isDemoMode } = useAdminAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [unreadCount, setUnreadCount] = useState(8)
  const [messageCount, setMessageCount] = useState(3)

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
    { id: 1, title: 'New Order #ORD-1234', message: 'Customer John Doe placed an order', time: '5 min ago', read: false, type: 'order' },
    { id: 2, title: 'Low Stock Alert', message: 'Product "Wireless Headphones" has 5 left', time: '1 hour ago', read: false, type: 'stock' },
    { id: 3, title: 'Refund Request #REF-001', message: 'Customer requested refund for order #ORD-1234', time: '2 hours ago', read: false, type: 'refund' },
    { id: 4, title: 'New Customer Registered', message: 'Jane Smith created an account', time: '3 hours ago', read: true, type: 'customer' },
    { id: 5, title: 'Promotion Expiry', message: 'Summer Sale ends in 2 days', time: '5 hours ago', read: true, type: 'promotion' },
  ]

  const profileMenu = [
    { icon: FiUser, label: 'My Profile', path: '/admin-dashboard/profile' },
    { icon: FiSettings, label: 'Account Settings', path: '/admin-dashboard/settings' },
    { icon: FiClock, label: 'Activity Log', path: '/admin-dashboard/activity' },
    { divider: true },
    { icon: FiLogOut, label: 'Logout', action: handleLogout },
  ]

  return (
    <header className="fixed top-0 right-0 left-0 z-40 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50">
      <div className="flex items-center justify-between px-4 h-16">
        {/* Left */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <FiMenu className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </motion.button>
          {isMobile && (
            <span className="text-lg font-bold text-gray-800 dark:text-white">Admin Panel</span>
          )}
        </div>

        {/* Search */}
        <div className="flex-1 max-w-xl mx-4 hidden md:block" ref={searchRef}>
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders, products, customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchOpen(true)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl border border-transparent focus:border-emerald-500 focus:bg-white dark:focus:bg-gray-600 transition-all duration-200 outline-none"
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
                    <button className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-3">
                      <FiSearch className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">Order #ORD-1234</span>
                    </button>
                    <button className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-3">
                      <FiSearch className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">Wireless Headphones</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Demo Mode Badge */}
          {isDemoMode && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-medium rounded-full"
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
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            {theme === 'dark' ? (
              <FiSun className="w-5 h-5 text-yellow-400" />
            ) : (
              <FiMoon className="w-5 h-5 text-gray-600" />
            )}
          </motion.button>

          {/* Calendar */}
          <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors hidden sm:block">
            <FiCalendar className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>

          {/* Messages */}
          <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative">
            <FiMessageCircle className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            {messageCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-emerald-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {messageCount}
              </span>
            )}
          </button>

          {/* Notifications */}
          <div className="relative" ref={notificationRef}>
            <button
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative"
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
                    <button className="text-sm text-emerald-600 hover:underline">Mark all read</button>
                  </div>
                  <div className="max-h-96 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors ${
                          !notification.read ? 'bg-emerald-50 dark:bg-emerald-900/20' : ''
                        }`}
                      >
                        <p className="text-sm font-medium text-gray-800 dark:text-white">{notification.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{notification.message}</p>
                        <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-gray-200 dark:border-gray-700">
                    <button className="w-full text-center text-sm text-emerald-600 hover:underline font-medium">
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
              className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-semibold text-sm">
                {user?.name?.charAt(0) || 'A'}
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden md:block">
                {user?.name || 'Admin'}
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
                    <p className="font-semibold text-gray-800 dark:text-white">{user?.name || 'Admin User'}</p>
                    <p className="text-sm text-gray-500">{user?.email || 'admin@store.com'}</p>
                    <p className="text-xs text-emerald-600 mt-1 font-medium">Administrator</p>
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
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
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

export default AdminTopNav