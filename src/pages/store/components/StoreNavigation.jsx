import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  FiHome, FiPackage, FiGrid, FiGift, FiCalendar,
  FiStar, FiInfo, FiSearch, FiArrowLeft
} from 'react-icons/fi'

const StoreNavigation = ({ activeTab, setActiveTab }) => {
  const navigate = useNavigate()

  const tabs = [
    { id: 'home', label: 'Home', icon: FiHome },
    { id: 'products', label: 'Products', icon: FiPackage },
    { id: 'categories', label: 'Categories', icon: FiGrid },
    { id: 'offers', label: 'Offers', icon: FiGift },
    { id: 'events', label: 'Events', icon: FiCalendar },
    { id: 'reviews', label: 'Reviews', icon: FiStar },
    { id: 'about', label: 'About', icon: FiInfo },
  ]

  return (
    <div className="sticky top-0 z-40 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/')}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <FiArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>
            <nav className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
              {tabs.map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                return (
                  <motion.button
                    key={tab.id}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-2 whitespace-nowrap ${
                      isActive 
                        ? 'text-amber-600 dark:text-amber-400' 
                        : 'text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full"
                      />
                    )}
                  </motion.button>
                )
              })}
            </nav>
          </div>

          <button className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <FiSearch className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default StoreNavigation