import { motion } from 'framer-motion'
import { 
  FiStar, FiUsers, FiPackage, FiDollarSign, FiClock,
  FiMapPin, FiMail, FiPhone, FiHeart, FiShare2,
  FiMessageCircle, FiFacebook, FiInstagram, FiTwitter,
  FiYoutube, FiCheckCircle, FiTruck, FiShield,
  FiAward, FiTrendingUp, FiGlobe, FiSend
} from 'react-icons/fi'
import { FaTiktok, FaWhatsapp } from 'react-icons/fa'
import { MdStorefront } from 'react-icons/md'

const StoreHeader = ({ store, isFollowing, setIsFollowing, isLiked, setIsLiked }) => {
  const headerVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const socialLinks = [
    { icon: FiFacebook, label: 'Facebook', color: 'hover:text-blue-600' },
    { icon: FiInstagram, label: 'Instagram', color: 'hover:text-pink-600' },
    { icon: FaTiktok, label: 'TikTok', color: 'hover:text-black' },
    { icon: FiYoutube, label: 'YouTube', color: 'hover:text-red-600' },
    { icon: FaWhatsapp, label: 'WhatsApp', color: 'hover:text-green-600' },
  ]

  return (
    <motion.div
      variants={headerVariants}
      initial="hidden"
      animate="visible"
      className="relative"
    >
      {/* Cover Photo */}
      <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden">
        <img 
          src={store.coverImage} 
          alt={store.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        {/* Store Logo */}
        <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col md:flex-row items-start md:items-end gap-4">
          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="w-28 h-28 md:w-36 md:h-36 rounded-2xl border-4 border-white dark:border-slate-800 shadow-2xl overflow-hidden bg-white flex-shrink-0"
          >
            <img 
              src={store.logo} 
              alt={store.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="flex-1 text-white">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl md:text-4xl font-bold">{store.name}</h1>
              {store.verified && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-emerald-500/90 backdrop-blur-sm rounded-full text-xs font-medium">
                  <FiCheckCircle className="w-3 h-3" />
                  Verified
                </span>
              )}
              {store.topRated && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-amber-500/90 backdrop-blur-sm rounded-full text-xs font-medium">
                  <FiAward className="w-3 h-3" />
                  Top Rated
                </span>
              )}
            </div>
            <p className="text-white/90 text-sm md:text-base mt-1">{store.slogan}</p>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-white/80">
              <span className="flex items-center gap-1">
                <FiStar className="w-4 h-4 text-yellow-400" />
                {store.rating} ★ ({store.totalReviews} reviews)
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
                <FiClock className="w-4 h-4" />
                {store.responseTime}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 md:gap-3 mt-4 md:mt-0">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsFollowing(!isFollowing)}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
                isFollowing 
                  ? 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30'
                  : 'bg-white text-gray-800 hover:shadow-xl'
              }`}
            >
              <FiUsers className="w-4 h-4" />
              {isFollowing ? 'Following' : 'Follow Store'}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsLiked(!isLiked)}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
                isLiked 
                  ? 'bg-red-500/80 backdrop-blur-sm text-white'
                  : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30'
              }`}
            >
              <FiHeart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              {isLiked ? 'Liked' : 'Like'}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-200 flex items-center gap-2"
            >
              <FiShare2 className="w-4 h-4" />
              Share
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-emerald-500/90 backdrop-blur-sm text-white rounded-xl hover:bg-emerald-600/90 transition-all duration-200 flex items-center gap-2"
            >
              <FiMessageCircle className="w-4 h-4" />
              Chat Now
            </motion.button>
          </div>
        </div>
      </div>

      {/* Store Info Bar */}
      <motion.div
        variants={itemVariants}
        className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50"
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
              <span className="flex items-center gap-1">
                <FiClock className="w-4 h-4 text-emerald-500" />
                {store.businessHours}
              </span>
              <span className="flex items-center gap-1">
                <FiTruck className="w-4 h-4 text-blue-500" />
                {store.deliveryInfo}
              </span>
              <span className="flex items-center gap-1">
                <FiMapPin className="w-4 h-4 text-amber-500" />
                {store.location}
              </span>
            </div>

            {/* Social Links */}
            <div className="flex gap-2">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className={`p-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300 ${social.color} transition-all`}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default StoreHeader