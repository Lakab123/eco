import { motion } from 'framer-motion'
import { 
  FiStar, FiUsers, FiPackage, FiDollarSign,
  FiMapPin, FiClock, FiMail, FiPhone,
  FiFacebook, FiInstagram, FiTwitter, FiYoutube,
  FiCheckCircle, FiAward, FiTrendingUp, FiHeart,
  FiEdit2, FiShare2, FiCalendar
} from 'react-icons/fi'
import { FaTiktok } from 'react-icons/fa'

const MyStore = () => {
  const store = {
    name: 'TechHub Store',
    logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop',
    cover: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&h=300&fit=crop',
    rating: 4.8,
    followers: 1234,
    totalProducts: 234,
    totalSales: 5678,
    since: '2020',
    slogan: 'Premium Tech Products, Delivered with Care',
    about: 'TechHub Store is your premier destination for cutting-edge technology products. We curate the best gadgets and accessories to enhance your digital lifestyle.',
    contact: {
      email: 'info@techhub.com',
      phone: '+1 234 567 890',
      address: '123 Tech Street, Silicon Valley, CA 94025'
    },
    hours: 'Mon-Sat: 9:00 AM - 9:00 PM, Sun: 10:00 AM - 6:00 PM',
    delivery: 'Free delivery on orders over $50 • Estimated delivery: 2-4 business days',
    returnPolicy: '30-day return policy • Full refund or exchange',
    warranty: '1-year warranty on all products',
    social: {
      facebook: 'https://facebook.com/techhub',
      instagram: 'https://instagram.com/techhub',
      twitter: 'https://twitter.com/techhub',
      youtube: 'https://youtube.com/techhub',
      tiktok: 'https://tiktok.com/@techhub'
    },
    badges: ['Trusted Seller', 'Featured Store', 'Top Rated']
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
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            My Store
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your store and view store performance</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2 text-sm">
            <FiShare2 className="w-4 h-4" />
            Share Store
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2 text-sm">
            <FiEdit2 className="w-4 h-4" />
            Edit Store
          </button>
        </div>
      </motion.div>

      {/* Store Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden"
      >
        {/* Cover Image */}
        <div className="relative h-48 md:h-64 bg-gradient-to-r from-amber-500 to-orange-600">
          <img src={store.cover} alt="Store Cover" className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-4 right-4 flex gap-2">
            {store.badges.map((badge, index) => (
              <span key={index} className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-medium rounded-full flex items-center gap-1">
                {index === 0 && <FiAward className="w-3 h-3 text-amber-500" />}
                {index === 1 && <FiCheckCircle className="w-3 h-3 text-emerald-500" />}
                {index === 2 && <FiTrendingUp className="w-3 h-3 text-blue-500" />}
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Store Info */}
        <div className="px-6 pb-6 relative">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-4 -mt-16">
            {/* Logo */}
            <div className="w-32 h-32 rounded-2xl border-4 border-white dark:border-slate-800 shadow-xl overflow-hidden bg-white">
              <img src={store.logo} alt={store.name} className="w-full h-full object-cover" />
            </div>
            
            {/* Details */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{store.name}</h2>
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 text-xs font-medium rounded-full flex items-center gap-1">
                  <FiCheckCircle className="w-3 h-3" />
                  Verified
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{store.slogan}</p>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <FiStar className="w-4 h-4 text-yellow-500" />
                  {store.rating} ★
                </span>
                <span className="flex items-center gap-1">
                  <FiUsers className="w-4 h-4" />
                  {store.followers} followers
                </span>
                <span className="flex items-center gap-1">
                  <FiPackage className="w-4 h-4" />
                  {store.totalProducts} products
                </span>
                <span className="flex items-center gap-1">
                  <FiDollarSign className="w-4 h-4" />
                  {store.totalSales} sales
                </span>
                <span className="flex items-center gap-1">
                  <FiCalendar className="w-4 h-4" />
                  Since {store.since}
                </span>
              </div>
            </div>

            {/* Follow Button */}
            <button className="px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium">
              <FiHeart className="w-4 h-4 inline mr-2" />
              Follow Store
            </button>
          </div>
        </div>
      </motion.div>

      {/* Store Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* About */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
        >
          <h3 className="font-semibold text-gray-800 dark:text-white mb-3">About Store</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">{store.about}</p>
          
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <FiMapPin className="w-4 h-4 text-amber-500" />
              {store.contact.address}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <FiMail className="w-4 h-4 text-amber-500" />
              {store.contact.email}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <FiPhone className="w-4 h-4 text-amber-500" />
              {store.contact.phone}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <FiClock className="w-4 h-4 text-amber-500" />
              {store.hours}
            </div>
          </div>
        </motion.div>

        {/* Policies & Social */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
        >
          <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Store Policies</h3>
          <div className="space-y-3">
            <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">🚚 Delivery</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{store.delivery}</p>
            </div>
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">🔄 Return Policy</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{store.returnPolicy}</p>
            </div>
            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">🛡️ Warranty</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{store.warranty}</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-4">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Social Media</h4>
            <div className="flex gap-2">
              <a href={store.social.facebook} className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-gray-600 dark:text-gray-300">
                <FiFacebook className="w-4 h-4" />
              </a>
              <a href={store.social.instagram} className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-pink-50 dark:hover:bg-pink-900/20 transition-colors text-gray-600 dark:text-gray-300">
                <FiInstagram className="w-4 h-4" />
              </a>
              <a href={store.social.twitter} className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-gray-600 dark:text-gray-300">
                <FiTwitter className="w-4 h-4" />
              </a>
              <a href={store.social.youtube} className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-gray-600 dark:text-gray-300">
                <FiYoutube className="w-4 h-4" />
              </a>
              <a href={store.social.tiktok} className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-black/10 transition-colors text-gray-600 dark:text-gray-300">
                <FaTiktok className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default MyStore