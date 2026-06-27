import { motion } from 'framer-motion'
import { 
  FiFacebook, FiInstagram, FiYoutube, FiTwitter,
  FiMail, FiMapPin, FiPhone, FiClock,
  FiShoppingBag, FiHeart, FiBell, FiUser,
  FiGrid, FiTag, FiTrendingUp
} from 'react-icons/fi'
import { FaTiktok } from 'react-icons/fa'

const Footer = () => {
  const isLoggedIn = true
  const user = {
    name: 'John Doe',
    avatar: 'JD'
  }

  const footerSections = [
    {
      title: 'Customer Area',
      icon: FiUser,
      links: [
        { label: 'My Orders', icon: FiShoppingBag },
        { label: 'Wishlist', icon: FiHeart },
        { label: 'Notifications', icon: FiBell },
        { label: 'Profile', icon: FiUser }
      ]
    },
    {
      title: 'Shopping',
      icon: FiGrid,
      links: [
        { label: 'Categories', icon: FiGrid },
        { label: 'New Arrivals', icon: FiTag },
        { label: 'Offers', icon: FiTag },
        { label: 'Trending Products', icon: FiTrendingUp }
      ]
    },
    {
      title: 'Support',
      icon: FiMail,
      links: [
        { label: 'Help Center', icon: FiMail },
        { label: 'Contact Support', icon: FiPhone },
        { label: 'FAQs', icon: FiClock }
      ]
    }
  ]

  const socialLinks = [
    { icon: FiFacebook, label: 'Facebook', color: 'hover:text-blue-600' },
    { icon: FiInstagram, label: 'Instagram', color: 'hover:text-pink-600' },
    { icon: FiYoutube, label: 'YouTube', color: 'hover:text-red-600' },
    { icon: FiTwitter, label: 'Twitter', color: 'hover:text-blue-400' },
    { icon: FaTiktok, label: 'TikTok', color: 'hover:text-black' }
  ]

  return (
    <footer className="mt-12 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-700/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Customer Profile Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg">
                {user.avatar}
              </div>
              <div>
                <p className="font-semibold text-gray-800 dark:text-white">
                  {user.name}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Customer since 2024
                </p>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                🎉 Welcome back! You have 3 items in your cart
              </p>
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                <section.icon className="w-4 h-4 text-blue-500" />
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4 }}
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2"
                    >
                      <link.icon className="w-3 h-3" />
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter & Social */}
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4">
              Newsletter
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              Subscribe to get special offers and updates
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl border border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 transition-all duration-200 outline-none text-sm"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all text-sm">
                Subscribe
              </button>
            </div>

            <div className="mt-4">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Follow Us
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href="#"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className={`p-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-400 ${social.color} transition-all`}
                  >
                    <social.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © 2024 Store. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500 dark:text-gray-400">
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer