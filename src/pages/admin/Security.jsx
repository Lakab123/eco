import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FiShield, FiLock, FiUnlock, FiUsers, FiGlobe,
  FiClock, FiCheckCircle, FiXCircle, FiSettings,
  FiEye, FiEyeOff, FiRefreshCw, FiAlertTriangle,
  FiUserCheck, FiUserX, FiActivity, FiMonitor,
  FiSmartphone, FiTablet
} from 'react-icons/fi'

const Security = () => {
  const [activeTab, setActiveTab] = useState('general')
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const tabs = [
    { id: 'general', label: 'General', icon: FiShield },
    { id: 'permissions', label: 'Role Permissions', icon: FiUsers },
    { id: 'sessions', label: 'Session Management', icon: FiClock },
    { id: '2fa', label: 'Two-Factor Auth', icon: FiLock },
    { id: 'devices', label: 'Device Tracking', icon: FiMonitor },
  ]

  const activeSessions = [
    { device: 'Chrome on Windows 10', location: 'New York, USA', ip: '192.168.1.1', lastActive: '2024-01-15 14:30:25', status: 'active', current: true },
    { device: 'Safari on iPhone 14', location: 'New York, USA', ip: '192.168.1.2', lastActive: '2024-01-15 13:45:12', status: 'active', current: false },
    { device: 'Firefox on MacOS', location: 'Boston, USA', ip: '192.168.1.3', lastActive: '2024-01-14 22:10:08', status: 'inactive', current: false },
  ]

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Security Settings</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Configure security, permissions, and access control</p>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2 disabled:opacity-50"
        >
          {isSaving ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              Saving...
            </>
          ) : saved ? (
            <>
              <FiCheckCircle className="w-4 h-4" />
              Saved!
            </>
          ) : (
            <>
              <FiSettings className="w-4 h-4" />
              Save Changes
            </>
          )}
        </button>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:w-64 flex-shrink-0"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sticky top-20">
            <div className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex-1"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            {activeTab === 'general' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">General Security Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <div>
                      <h4 className="font-medium text-gray-800 dark:text-white">Password Policy</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Minimum 8 characters, uppercase, lowercase, number</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button className="px-3 py-1 text-sm text-blue-600 hover:underline">Configure</button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <div>
                      <h4 className="font-medium text-gray-800 dark:text-white">Session Timeout</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Auto-logout after 30 minutes of inactivity</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <select className="px-3 py-1.5 bg-white dark:bg-gray-600 rounded-lg border border-gray-300 dark:border-gray-500 text-sm focus:border-blue-500 outline-none">
                        <option>15 min</option>
                        <option selected>30 min</option>
                        <option>45 min</option>
                        <option>60 min</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <div>
                      <h4 className="font-medium text-gray-800 dark:text-white">Login Attempts</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Lock account after 5 failed attempts</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <select className="px-3 py-1.5 bg-white dark:bg-gray-600 rounded-lg border border-gray-300 dark:border-gray-500 text-sm focus:border-blue-500 outline-none">
                        <option>3 attempts</option>
                        <option selected>5 attempts</option>
                        <option>10 attempts</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <div>
                      <h4 className="font-medium text-gray-800 dark:text-white">IP Whitelist</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Restrict admin access to specific IP addresses</p>
                    </div>
                    <button className="px-3 py-1 text-sm text-blue-600 hover:underline">Manage</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'permissions' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Role Permissions</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700/50">
                      <tr className="text-left text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        <th className="px-4 py-3 font-medium">Permission</th>
                        <th className="px-4 py-3 font-medium text-center">Super Admin</th>
                        <th className="px-4 py-3 font-medium text-center">Manager</th>
                        <th className="px-4 py-3 font-medium text-center">Shopkeeper</th>
                        <th className="px-4 py-3 font-medium text-center">Support</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                      {['Dashboard Access', 'View Orders', 'Manage Products', 'Manage Customers', 'View Reports', 'Manage Staff', 'Manage Settings'].map((permission) => (
                        <tr key={permission} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">{permission}</td>
                          <td className="px-4 py-3 text-center"><FiCheckCircle className="w-4 h-4 text-green-500 mx-auto" /></td>
                          <td className="px-4 py-3 text-center"><FiCheckCircle className="w-4 h-4 text-green-500 mx-auto" /></td>
                          <td className="px-4 py-3 text-center"><FiXCircle className="w-4 h-4 text-red-500 mx-auto" /></td>
                          <td className="px-4 py-3 text-center"><FiXCircle className="w-4 h-4 text-red-500 mx-auto" /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors text-sm">
                  Edit Permissions
                </button>
              </div>
            )}

            {activeTab === 'sessions' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Active Sessions</h3>
                  <button className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors text-sm">
                    Logout All Sessions
                  </button>
                </div>
                <div className="space-y-3">
                  {activeSessions.map((session, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`p-4 rounded-xl border-2 ${
                        session.current 
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                          : session.status === 'active'
                          ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                          : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/30'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          {session.device.includes('Windows') ? <FiMonitor className="w-5 h-5 text-blue-500" /> :
                           session.device.includes('iPhone') ? <FiSmartphone className="w-5 h-5 text-green-500" /> :
                           <FiMonitor className="w-5 h-5 text-purple-500" />}
                          <div>
                            <p className="font-medium text-gray-800 dark:text-white">{session.device}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{session.location} • {session.ip}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {session.current && (
                            <span className="px-2 py-1 bg-blue-500 text-white text-xs font-medium rounded-full">
                              Current Session
                            </span>
                          )}
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            Last active: {session.lastActive}
                          </span>
                          {!session.current && (
                            <button className="px-3 py-1 text-sm text-red-600 hover:underline">
                              Logout
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === '2fa' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Two-Factor Authentication</h3>
                <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-800 dark:text-white">2FA Status</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Two-factor authentication adds an extra layer of security to your account
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-sm font-medium rounded-full">
                        Not Enabled
                      </span>
                      <button className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors">
                        Enable 2FA
                      </button>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl">
                    <div className="flex items-start gap-3">
                      <FiAlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Enabling 2FA will require you to enter a verification code from your authenticator app
                          every time you log in. Please make sure to backup your recovery codes.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl text-center">
                    <FiLock className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-800 dark:text-white">Authenticator App</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Google Authenticator, Authy, etc.</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl text-center">
                    <FiSmartphone className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-800 dark:text-white">SMS Verification</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Receive codes via SMS</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl text-center">
                    <FiCheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-800 dark:text-white">Backup Codes</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Generate recovery codes</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'devices' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Device Tracking</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <div>
                      <h4 className="font-medium text-gray-800 dark:text-white">Trusted Devices</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">4 devices are marked as trusted</p>
                    </div>
                    <button className="px-3 py-1 text-sm text-blue-600 hover:underline">Manage</button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <div>
                      <h4 className="font-medium text-gray-800 dark:text-white">Recent Login Locations</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Last login from New York, USA</p>
                    </div>
                    <button className="px-3 py-1 text-sm text-blue-600 hover:underline">View History</button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <div>
                      <h4 className="font-medium text-gray-800 dark:text-white">Device Activity</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Monitor all device activities</p>
                    </div>
                    <button className="px-3 py-1 text-sm text-blue-600 hover:underline">View Logs</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Security