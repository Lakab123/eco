import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FiUser, FiMail, FiPhone, FiMapPin, FiLock, FiShield,
  FiClock, FiCheckCircle, FiEdit2, FiCamera
} from 'react-icons/fi'

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: 'Admin User',
    email: 'admin@store.com',
    phone: '+1 234 567 890',
    address: '123 Main Street, New York, NY 10001',
    bio: 'Super Admin with 5+ years of experience in eCommerce management.',
  })

  const loginHistory = [
    { date: '2024-01-15 14:30', device: 'Chrome on Windows', location: 'New York, USA', status: 'success' },
    { date: '2024-01-15 08:45', device: 'Safari on iPhone', location: 'New York, USA', status: 'success' },
    { date: '2024-01-14 22:10', device: 'Chrome on Mac', location: 'Boston, USA', status: 'success' },
    { date: '2024-01-14 16:20', device: 'Firefox on Windows', location: 'New York, USA', status: 'failed' },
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
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Profile</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your profile and account settings</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2"
        >
          <FiEdit2 className="w-4 h-4" />
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-5xl font-bold mx-auto">
                  {profile.name.charAt(0)}
                </div>
                <button className="absolute bottom-0 right-0 p-2 bg-blue-500 rounded-full text-white hover:bg-blue-600 transition-colors">
                  <FiCamera className="w-4 h-4" />
                </button>
              </div>
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mt-4">{profile.name}</h2>
              <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Super Admin</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{profile.bio}</p>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                <FiMail className="w-4 h-4 text-gray-400" />
                <div className="flex-1">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{profile.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                <FiPhone className="w-4 h-4 text-gray-400" />
                <div className="flex-1">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Phone</p>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{profile.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                <FiMapPin className="w-4 h-4 text-gray-400" />
                <div className="flex-1">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Address</p>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{profile.address}</p>
                </div>
              </div>
            </div>

            {/* Security Quick Actions */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
                <FiLock className="w-5 h-5 mx-auto mb-1" />
                <span className="text-xs font-medium">Change Password</span>
              </button>
              <button className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
                <FiShield className="w-5 h-5 mx-auto mb-1" />
                <span className="text-xs font-medium">2FA Setup</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Login History */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Login History</h3>
            <div className="space-y-3">
              {loginHistory.map((log, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      log.status === 'success' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
                    }`}>
                      {log.status === 'success' ? (
                        <FiCheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <FiClock className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-white">{log.device}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{log.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 dark:text-gray-400">{log.date}</p>
                    <span className={`text-xs font-medium ${
                      log.status === 'success' ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Security Stats */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl text-center">
                <p className="text-2xl font-bold text-gray-800 dark:text-white">12</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Total Logins</p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl text-center">
                <p className="text-2xl font-bold text-green-500">11</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Successful</p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl text-center">
                <p className="text-2xl font-bold text-red-500">1</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Failed</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Profile