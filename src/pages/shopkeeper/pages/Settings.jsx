import { motion } from 'framer-motion'
import { FiSettings } from 'react-icons/fi'
import StoreSettings from '../components/Store/StoreSettings'

const Settings = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            Settings
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Configure your store settings</p>
        </div>
      </motion.div>

      <StoreSettings />
    </div>
  )
}

export default Settings