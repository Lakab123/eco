import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useAdminAuth } from '../hooks/useAdminAuth'
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiShield, FiUsers, FiLayout } from 'react-icons/fi'
import { MdStorefront } from 'react-icons/md';
import { useShopkeeperAuth } from '../hooks/useShopkeeperAuth'
const Login = () => {
  const navigate = useNavigate()
  const { login, enableDemoMode } = useAuth()
  const { enableDemoMode: enableShopkeeperDemo } = useShopkeeperAuth()
  const { login: adminLogin, enableDemoMode: enableAdminDemo } = useAdminAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    setTimeout(() => {
      login({
        name: 'Admin User',
        email: formData.email,
        role: 'super_admin'
      })
      navigate('/admin/dashboard')
      setIsLoading(false)
    }, 1000)
  }

const handleDemoLogin = (userType) => {
  if (userType === 'shopkeeper') {
    // Shopkeeper Demo
    enableShopkeeperDemo()
    navigate('/shopkeeper/dashboard')
  } else if (userType === 'admin-dashboard') {
    // Admin Dashboard Demo
    enableAdminDemo()
    navigate('/admin-dashboard/dashboard')
  } else if (userType === 'super-admin') {
    // Super Admin Demo
    enableDemoMode('admin')
    navigate('/admin/dashboard')
  } else {
    // Customer Demo
    enableDemoMode('customer')
    navigate('/')
  }
}

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-emerald-950 flex items-center justify-center p-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md"
      >
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20 dark:border-slate-700/50">
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, type: 'spring' }}
              className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 dark:from-emerald-500 dark:to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
            >
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </motion.div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Welcome Back</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Sign in to your account</p>
          </motion.div>

          {/* Demo Mode Buttons */}
          <motion.div variants={itemVariants} className="space-y-3 mb-6">
            <button
              onClick={() => handleDemoLogin('shopkeeper')}
              className="w-full py-3 px-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              <MdStorefront className="w-5 h-5" />
              Continue as Shopkeeper Demo
            </button>
            <button
              onClick={() => handleDemoLogin('customer')}
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              <FiUser className="w-5 h-5" />
              Continue as Customer Demo
            </button>
            <button
              onClick={() => handleDemoLogin('admin-dashboard')}
              className="w-full py-3 px-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              <FiLayout className="w-5 h-5" />
              Continue as Admin Demo
            </button>
            <button
              onClick={() => handleDemoLogin('super-admin')}
              className="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              <FiShield className="w-5 h-5" />
              Continue as Super Admin Demo
            </button>
            <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-2">
              No login required • Full access to explore
            </p>
          </motion.div>

          {/* Divider */}
          <motion.div variants={itemVariants} className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white/80 dark:bg-slate-800/80 text-gray-500 dark:text-gray-400">Or login with credentials</span>
            </div>
          </motion.div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
              <div className="relative group">
                <FiMail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 dark:group-focus-within:text-emerald-400 transition-colors" />
                <input
                  type="email"
                  placeholder="admin@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-emerald-500 focus:ring-2 focus:ring-blue-500 dark:focus:ring-emerald-500 transition-all duration-200 outline-none bg-gray-50 dark:bg-gray-700 focus:bg-white dark:focus:bg-gray-600"
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
              <div className="relative group">
                <FiLock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 dark:group-focus-within:text-emerald-400 transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-11 pr-11 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-emerald-500 focus:ring-2 focus:ring-blue-500 dark:focus:ring-emerald-500 transition-all duration-200 outline-none bg-gray-50 dark:bg-gray-700 focus:bg-white dark:focus:bg-gray-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                </button>
              </div>
            </motion.div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm"
              >
                {error}
              </motion.p>
            )}

            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-emerald-500 dark:to-teal-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                  Signing In...
                </div>
              ) : (
                'Sign In'
              )}
            </motion.button>

            <motion.div variants={itemVariants} className="text-center mt-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Don't have an account?{' '}
                <a href="#" className="text-blue-600 dark:text-emerald-400 hover:underline font-medium">
                  Sign Up
                </a>
              </p>
            </motion.div>
          </form>
        </div>
      </motion.div>
    </div>
  )
}

export default Login