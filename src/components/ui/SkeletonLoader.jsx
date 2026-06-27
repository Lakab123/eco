import { motion } from 'framer-motion'

const SkeletonLoader = ({ type = 'product' }) => {
  const skeletons = {
    product: (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
        <div className="aspect-square bg-gray-200 dark:bg-gray-700 animate-pulse" />
        <div className="p-3 space-y-2">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4" />
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/2" />
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/3" />
          <div className="flex justify-between items-center">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/4" />
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/3" />
          </div>
        </div>
      </div>
    ),
    card: (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 space-y-4">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4" />
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-5/6" />
        </div>
        <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
      </div>
    ),
    story: (
      <div className="flex-shrink-0 w-24">
        <div className="w-20 h-20 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mt-2" />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full"
    >
      {skeletons[type] || skeletons.product}
    </motion.div>
  )
}

export default SkeletonLoader