import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSave, FiEdit2, FiClock, FiMapPin, FiMail, FiPhone, FiGlobe } from 'react-icons/fi'

const StoreSettings = () => {
  const [settings, setSettings] = useState({
    storeName: 'TechHub Store',
    storeSlogan: 'Premium Tech Products, Delivered with Care',
    email: 'info@techhub.com',
    phone: '+1 234 567 890',
    address: '123 Tech Street, Silicon Valley, CA 94025',
    businessHours: 'Mon-Sat: 9:00 AM - 9:00 PM, Sun: 10:00 AM - 6:00 PM',
    deliveryCharges: 'Free delivery on orders over $50',
    returnPolicy: '30-day return policy • Full refund or exchange',
    paymentMethods: ['Credit Card', 'PayPal', 'Bank Transfer'],
    seoTitle: 'TechHub Store - Premium Tech Products',
    seoDescription: 'Shop the best tech products at TechHub Store. Quality assured, fast delivery.',
    socialLinks: {
      facebook: 'https://facebook.com/techhub',
      instagram: 'https://instagram.com/techhub',
      twitter: 'https://twitter.com/techhub',
    }
  })

  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)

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
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Store Settings</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Configure your store information</p>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2 disabled:opacity-50"
        >
          {isSaving ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              Saving...
            </>
          ) : saved ? (
            <>
              <FiSave className="w-4 h-4" />
              Saved!
            </>
          ) : (
            <>
              <FiSave className="w-4 h-4" />
              Save Changes
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Store Information */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
          <h4 className="font-medium text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <FiEdit2 className="w-4 h-4 text-amber-500" />
            Store Information
          </h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Store Name
              </label>
              <input
                type="text"
                value={settings.storeName}
                onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Store Slogan
              </label>
              <input
                type="text"
                value={settings.storeSlogan}
                onChange={(e) => setSettings({ ...settings, storeSlogan: e.target.value })}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <FiMail className="w-4 h-4 inline mr-1" />
                Email
              </label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <FiPhone className="w-4 h-4 inline mr-1" />
                Phone
              </label>
              <input
                type="tel"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <FiMapPin className="w-4 h-4 inline mr-1" />
                Address
              </label>
              <input
                type="text"
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none"
              />
            </div>
          </div>
        </div>

        {/* Business & Policies */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
            <h4 className="font-medium text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <FiClock className="w-4 h-4 text-amber-500" />
              Business Hours
            </h4>
            <input
              type="text"
              value={settings.businessHours}
              onChange={(e) => setSettings({ ...settings, businessHours: e.target.value })}
              className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none"
            />
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
            <h4 className="font-medium text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <FiGlobe className="w-4 h-4 text-amber-500" />
              Delivery & Returns
            </h4>
            <div className="space-y-3">
              <input
                type="text"
                value={settings.deliveryCharges}
                onChange={(e) => setSettings({ ...settings, deliveryCharges: e.target.value })}
                placeholder="Delivery charges"
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none"
              />
              <input
                type="text"
                value={settings.returnPolicy}
                onChange={(e) => setSettings({ ...settings, returnPolicy: e.target.value })}
                placeholder="Return policy"
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none"
              />
            </div>
          </div>
        </div>

        {/* SEO Settings */}
        <div className="md:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
          <h4 className="font-medium text-gray-800 dark:text-white mb-4">SEO Settings</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Meta Title
              </label>
              <input
                type="text"
                value={settings.seoTitle}
                onChange={(e) => setSettings({ ...settings, seoTitle: e.target.value })}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Meta Description
              </label>
              <input
                type="text"
                value={settings.seoDescription}
                onChange={(e) => setSettings({ ...settings, seoDescription: e.target.value })}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StoreSettings