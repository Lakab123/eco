import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiUser, FiUsers, FiChevronDown, FiCheck, FiShield } from 'react-icons/fi'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

const DemoModeSwitcher = () => {
  const { userType, switchToCustomerMode, switchToAdminMode, isDemoMode } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  if (!isDemoMode) return null

  const modes = [
    { 
      id: 'customer', 
      label: 'Customer Demo', 
      icon: FiUser,
      description: 'Shop as a customer',
      color: 'from-blue-500 to-blue-600'
    },
    { 
      id: 'admin', 
      label: 'Admin Demo', 
      icon: FiShield,
      description: 'Manage store as admin',
      color: 'from-purple-500 to-purple-600'
    }
  ]

  const currentMode = modes.find(m => m.id === userType) || modes[0]

  const handleSwitch = (modeId) => {
    if (modeId === 'customer') {
      switchToCustomerMode()
      // If on admin page, redirect to home
      if (window.location.pathname.includes('/admin')) {
        navigate('/')
      }
    } else {
      switchToAdminMode()
      // If on home page, redirect to admin
      if (window.location.pathname === '/') {
        navigate('/admin/dashboard')
      }
    }
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-xs font-medium shadow-lg hover:shadow-xl transition-all"
      >
        <currentMode.icon className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">{currentMode.label}</span>
        <FiChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
          >
            <div className="p-2">
              <div className="px-3 py-2 text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                Switch Demo Mode
              </div>
              {modes.map((mode) => {
                const Icon = mode.icon
                const isActive = userType === mode.id
                return (
                  <motion.button
                    key={mode.id}
                    whileHover={{ x: 4 }}
                    onClick={() => handleSwitch(mode.id)}
                    className={`w-full flex items-start gap-3 px-3 py-2.5 rounded-xl transition-all ${
                      isActive 
                        ? 'bg-blue-50 dark:bg-blue-900/20' 
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <div className={`p-1.5 rounded-lg bg-gradient-to-r ${mode.color} text-white`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-800 dark:text-white">
                          {mode.label}
                        </span>
                        {isActive && (
                          <FiCheck className="w-3.5 h-3.5 text-green-500" />
                        )}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {mode.description}
                      </p>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default DemoModeSwitcher