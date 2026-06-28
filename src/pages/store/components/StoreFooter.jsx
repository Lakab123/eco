import { motion } from 'framer-motion'
import { 
  FiMail, FiMapPin, FiPhone, FiClock,
  FiFacebook, FiInstagram, FiTwitter, FiYoutube,
  FiSend, FiHeart, FiShoppingBag, FiPackage,
  FiShield, FiTruck, FiRefreshCw
} from 'react-icons/fi'
import { FaTiktok, FaWhatsapp } from 'react-icons/fa'

const StoreFooter = ({ store }) => {
  const footerLinks = {
    'Customer Service': [
      { label: 'Help Center', icon: FiMail },
      { label: 'Contact Seller', icon: FiPhone },
      { label: 'Shipping Information', icon: FiTruck },
      { label: 'Return Policy', icon: FiRefreshCw },
    ],
    'Store Information': [
      { label: 'About Store', icon: FiMapPin },
      { label: 'Store Story', icon: FiHeart },
      { label: 'Careers', icon: FiPackage },
    ]
  }

  const socialLinks = [
    { icon: FiFacebook, label: 'Facebook' },
    { icon: FiInstagram, label: 'Instagram' },
    { icon: FaTiktok, label: 'TikTok' },
    { icon: FiYoutube, label: 'YouTube' },
    { icon: FaWhatsapp, label: 'WhatsApp' },
  ]

  const paymentMethods = [
    '💳 Visa', '💳 Mastercard', '💳 PayPal', '💳 Apple Pay',
    '💳 Google Pay', '💳 Bank Transfer'
  ]

  return (
    <footer className="mt-12 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-700/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Store Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-xl">
                {store.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white">{store.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{store.slogan}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">{store.about}</p>
            <div className="flex gap-2 mt-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={index}
                    href="#"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-gray-800 dark:text-white mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => {
                  const Icon = link.icon
                  return (
                    <li key={link.label}>
                      <a href="#" className="text-sm text-gray-600 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors flex items-center gap-2">
                        <Icon className="w-3 h-3" />
                        {link.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-gray-800 dark:text-white mb-4">Newsletter</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              Subscribe to get updates about new products and offers
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl border border-transparent focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none text-sm"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:shadow-lg transition-all"
              >
                <FiSend className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              <span className="text-sm text-gray-500 dark:text-gray-400">Payment Methods:</span>
              {paymentMethods.map((method) => (
                <span key={method} className="text-sm text-gray-600 dark:text-gray-300">{method}</span>
              ))}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              © {new Date().getFullYear()} {store.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default StoreFooter