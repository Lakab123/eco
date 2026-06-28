import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiSettings, FiEye, FiSave, FiX, FiCheck,
FiType, FiLayout, FiImage, FiVideo,
  FiClock, FiBell, FiMaximize2, FiMinimize2,
  FiArrowUp, FiArrowDown, FiTrash2, FiPlus,
  FiGrid, FiColumns, FiAlignLeft, FiAlignCenter, FiAlignRight
} from 'react-icons/fi'
import { MdDragIndicator } from 'react-icons/md'
import { MdPalette } from 'react-icons/md';
const StoreDesigner = () => {
  const [activeTab, setActiveTab] = useState('theme')
  const [isPreview, setIsPreview] = useState(false)
  const [sections, setSections] = useState([
    { id: 'hero', label: 'Hero Banner', enabled: true, order: 0 },
    { id: 'promotions', label: 'Promotions', enabled: true, order: 1 },
    { id: 'featured', label: 'Featured Products', enabled: true, order: 2 },
    { id: 'categories', label: 'Categories', enabled: true, order: 3 },
    { id: 'products', label: 'Products Grid', enabled: true, order: 4 },
    { id: 'testimonials', label: 'Testimonials', enabled: false, order: 5 },
    { id: 'newsletter', label: 'Newsletter', enabled: true, order: 6 },
  ])

  const [themeSettings, setThemeSettings] = useState({
    primaryColor: '#F59E0B',
    secondaryColor: '#F97316',
    accentColor: '#8B5CF6',
    fontFamily: 'Inter',
    layout: 'modern',
    cardStyle: 'rounded',
    buttonStyle: 'gradient',
  })

  const tabs = [
    { id: 'theme', label: 'Theme', icon: MdPalette },
    { id: 'layout', label: 'Layout', icon: FiLayout },
    { id: 'sections', label: 'Sections', icon: FiGrid },
    { id: 'typography', label: 'Typography', icon: FiType },
    { id: 'banner', label: 'Banner', icon: FiImage },
  ]

  const moveSection = (index, direction) => {
    const newSections = [...sections]
    const newIndex = direction === 'up' ? index - 1 : index + 1
    if (newIndex < 0 || newIndex >= sections.length) return
    const temp = newSections[index]
    newSections[index] = newSections[newIndex]
    newSections[newIndex] = temp
    setSections(newSections)
  }

  const toggleSection = (id) => {
    setSections(sections.map(s => 
      s.id === id ? { ...s, enabled: !s.enabled } : s
    ))
  }

  const colorOptions = [
    '#F59E0B', '#F97316', '#EF4444', '#EC4899', '#8B5CF6',
    '#3B82F6', '#06B6D4', '#10B981', '#22C55E', '#EAB308'
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            Store Designer
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Customize your store design and layout</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsPreview(!isPreview)}
            className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2 text-sm"
          >
            {isPreview ? <FiEye className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
            {isPreview ? 'Exit Preview' : 'Preview'}
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2 text-sm">
            <FiSave className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Settings Panel */}
        <div className="lg:w-96 flex-shrink-0">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-4 sticky top-20">
            {/* Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4 border-b border-gray-200 dark:border-gray-700">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/25'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {activeTab === 'theme' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Primary Color
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {colorOptions.map((color) => (
                        <button
                          key={color}
                          onClick={() => setThemeSettings({ ...themeSettings, primaryColor: color })}
                          className={`w-8 h-8 rounded-full border-2 transition-all ${
                            themeSettings.primaryColor === color 
                              ? 'border-gray-800 dark:border-white scale-110' 
                              : 'border-transparent hover:scale-110'
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Secondary Color
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {colorOptions.slice(2).map((color) => (
                        <button
                          key={color}
                          onClick={() => setThemeSettings({ ...themeSettings, secondaryColor: color })}
                          className={`w-8 h-8 rounded-full border-2 transition-all ${
                            themeSettings.secondaryColor === color 
                              ? 'border-gray-800 dark:border-white scale-110' 
                              : 'border-transparent hover:scale-110'
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Card Style
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['rounded', 'square', 'modern', 'minimal'].map((style) => (
                        <button
                          key={style}
                          onClick={() => setThemeSettings({ ...themeSettings, cardStyle: style })}
                          className={`px-3 py-2 rounded-xl text-xs font-medium capitalize transition-all ${
                            themeSettings.cardStyle === style
                              ? 'bg-amber-500 text-white'
                              : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                          }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'sections' && (
                <div className="space-y-3">
                  {sections.map((section, index) => (
                    <motion.div
                      key={section.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl"
                    >
                      <div className="cursor-move text-gray-400">
                        <MdDragIndicator className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800 dark:text-white">{section.label}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => toggleSection(section.id)}
                          className={`w-10 h-5 rounded-full transition-colors ${
                            section.enabled ? 'bg-amber-500' : 'bg-gray-300 dark:bg-gray-600'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                            section.enabled ? 'translate-x-5' : 'translate-x-0.5'
                          }`} />
                        </button>
                        <button
                          onClick={() => moveSection(index, 'up')}
                          disabled={index === 0}
                          className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors disabled:opacity-30"
                        >
                          <FiArrowUp className="w-3 h-3 text-gray-500" />
                        </button>
                        <button
                          onClick={() => moveSection(index, 'down')}
                          disabled={index === sections.length - 1}
                          className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors disabled:opacity-30"
                        >
                          <FiArrowDown className="w-3 h-3 text-gray-500" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === 'typography' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Font Family
                    </label>
                    <select className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 outline-none">
                      <option>Inter</option>
                      <option>Roboto</option>
                      <option>Poppins</option>
                      <option>Nunito</option>
                      <option>Montserrat</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Heading Size
                    </label>
                    <div className="flex gap-2">
                      {['Small', 'Medium', 'Large'].map((size) => (
                        <button
                          key={size}
                          className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'banner' && (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-amber-500 transition-colors cursor-pointer">
                    <FiImage className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500 dark:text-gray-400">Upload Banner Image</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">PNG, JPG up to 2MB</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Banner Text
                    </label>
                    <input
                      type="text"
                      placeholder="Welcome to our store..."
                      className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      CTA Button Text
                    </label>
                    <input
                      type="text"
                      placeholder="Shop Now"
                      className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-amber-500 outline-none"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'layout' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Layout Style
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Modern', 'Classic', 'Minimal', 'Bold'].map((style) => (
                        <button
                          key={style}
                          className="px-3 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Product Display
                    </label>
                    <div className="flex gap-2">
                      <button className="flex-1 px-3 py-2 bg-amber-500 text-white rounded-xl text-sm flex items-center justify-center gap-2">
                        <FiGrid className="w-4 h-4" />
                        Grid
                      </button>
                      <button className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl text-sm flex items-center justify-center gap-2">
                        <FiColumns className="w-4 h-4" />
                        List
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex gap-2">
              <button className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                <FiX className="w-4 h-4 inline mr-1" />
                Reset
              </button>
              <button className="flex-1 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:shadow-lg transition-all duration-200">
                <FiCheck className="w-4 h-4 inline mr-1" />
                Apply
              </button>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="flex-1">
          <div className={`bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden transition-all ${
            isPreview ? 'fixed inset-4 z-50 overflow-y-auto' : ''
          }`}>
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Live Preview</span>
                <span className="px-2 py-0.5 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs rounded-full">
                  Auto-save
                </span>
              </div>
              {isPreview && (
                <button
                  onClick={() => setIsPreview(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <FiX className="w-5 h-5 text-gray-500" />
                </button>
              )}
            </div>

            <div className="p-6">
              {/* Preview Content */}
              <div className="space-y-6">
                {/* Hero Section */}
                <div className="relative h-48 md:h-64 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center text-white">
                  <div className="text-center">
                    <h2 className="text-2xl md:text-4xl font-bold">Welcome to Your Store</h2>
                    <p className="text-white/90 mt-2">Discover amazing products</p>
                    <button className="mt-4 px-6 py-2 bg-white text-gray-800 rounded-xl font-medium hover:shadow-xl transition-all">
                      Shop Now
                    </button>
                  </div>
                </div>

                {/* Featured Products Preview */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Featured Products</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="bg-gray-100 dark:bg-gray-700 rounded-xl p-4">
                        <div className="h-32 bg-gray-200 dark:bg-gray-600 rounded-lg mb-3" />
                        <p className="text-sm font-medium text-gray-800 dark:text-white">Product {i}</p>
                        <p className="text-sm font-bold text-amber-600">$49.99</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sections Preview */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Store Sections</h3>
                  <div className="space-y-2">
                    {sections.filter(s => s.enabled).map((section) => (
                      <div key={section.id} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl flex items-center justify-between">
                        <span className="text-sm text-gray-700 dark:text-gray-300">{section.label}</span>
                        <FiCheck className="w-4 h-4 text-green-500" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StoreDesigner