import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiPackage, FiSearch } from 'react-icons/fi'

const Products = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            Products
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your product catalog</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2">
          <FiPlus className="w-4 h-4" />
          Add Product
        </button>
      </motion.div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 text-center">
        <FiPackage className="w-16 h-16 text-amber-500 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Product Management</h3>
        <p className="text-gray-500 dark:text-gray-400">Add, edit, and manage your products here</p>
        <button className="mt-4 px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:shadow-lg transition-all duration-200">
          Add Your First Product
        </button>
      </div>
    </div>
  )
}

export default Products