import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiUser, FiPackage, FiHeart, FiBell, FiSettings, 
  FiLogOut, FiChevronDown, FiShoppingBag, FiStar,
  FiClock, FiGift
} from 'react-icons/fi'
import { useAuth } from '../../../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

const CustomerProfile = () => {
  const { user, logout, isDemoMode, userType } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const menuItems = [
    { icon: FiUser, label: 'My Profile', path: '/profile' },
    { icon: FiShoppingBag, label: 'My Orders', path: '/orders' },
    { icon: FiHeart, label: 'Wishlist', path: '/wishlist' },
    { icon: FiBell, label: 'Notifications', path: '/notifications' },
    { icon: FiSettings, label: 'Settings', path: '/settings' },
    { divider: true },
    { icon: FiLogOut, label: 'Logout', action: handleLogout },
  ]

  // Don't show profile for admin users on home page
  if (userType === 'admin' && !isDemoMode) return null

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
          {user?.avatar || 'C'}
        </div>
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden md:block">
          {user?.name || 'Customer'}
        </span>
        <FiChevronDown className={`w-3 h-3 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 mt-2 w-56 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden z-50"
          >
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                  {user?.avatar || 'C'}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 dark:text-white">{user?.name || 'Customer'}</p>
                  <p className="text-xs text-gray-500">{user?.email || 'customer@demo.com'}</p>
                  {isDemoMode && (
                    <p className="text-xs text-yellow-600 font-medium">🔓 Demo Mode</p>
                  )}
                </div>
              </div>
            </div>
            <div className="py-2">
              {menuItems.map((item, index) => (
                item.divider ? (
                  <div key={`divider-${index}`} className="border-t border-gray-200 dark:border-gray-700 my-1" />
                ) : (
                  <motion.button
                    key={item.label}
                    whileHover={{ x: 4 }}
                    onClick={item.action || (() => navigate(item.path))}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                    {item.label === 'Logout' && isDemoMode && (
                      <span className="ml-auto text-xs text-yellow-500">(Demo)</span>
                    )}
                  </motion.button>
                )
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default CustomerProfile