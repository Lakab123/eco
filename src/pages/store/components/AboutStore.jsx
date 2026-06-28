import { motion } from 'framer-motion'
import { 
  FiAward, FiClock, FiTruck, FiShield, FiRefreshCw,
  FiCheckCircle, FiTrendingUp, FiUsers, FiPackage,
  FiMapPin, FiMail, FiPhone, FiGlobe
} from 'react-icons/fi'

const AboutStore = ({ store }) => {
  const achievements = [
    { icon: FiAward, label: 'Top Rated Store', value: '4.8 ★' },
    { icon: FiUsers, label: 'Happy Customers', value: '5,678+' },
    { icon: FiPackage, label: 'Products Sold', value: '12,345+' },
    { icon: FiTrendingUp, label: 'Growth Rate', value: '+156%' },
  ]

  const policies = [
    { icon: FiTruck, label: 'Delivery', description: 'Free delivery on orders over $50' },
    { icon: FiRefreshCw, label: 'Returns', description: '30-day return policy' },
    { icon: FiShield, label: 'Warranty', description: '1-year warranty on all products' },
    { icon: FiClock, label: 'Support', description: '24/7 customer support' },
  ]

  return (
    <div className="space-y-8">
      {/* Store Story */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
      >
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">About {store.name}</h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          {store.about}
        </p>
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl text-center">
                <Icon className="w-6 h-6 text-amber-500 mx-auto mb-2" />
                <p className="text-lg font-bold text-gray-800 dark:text-white">{achievement.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{achievement.label}</p>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* Store Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Store Information</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
              <FiMapPin className="w-4 h-4 text-amber-500" />
              {store.location}
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
              <FiMail className="w-4 h-4 text-amber-500" />
              {store.email}
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
              <FiPhone className="w-4 h-4 text-amber-500" />
              {store.phone}
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
              <FiGlobe className="w-4 h-4 text-amber-500" />
              {store.website}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Store Policies</h3>
          <div className="space-y-3">
            {policies.map((policy, index) => {
              const Icon = policy.icon
              return (
                <div key={index} className="flex items-start gap-3">
                  <div className="p-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                    <Icon className="w-4 h-4 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-white">{policy.label}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{policy.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </motion.div>

      {/* Business Hours */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Business Hours</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {store.businessHours.map((day, index) => (
            <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-center">
              <p className="text-sm font-medium text-gray-800 dark:text-white">{day.day}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{day.hours}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default AboutStore