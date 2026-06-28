import { motion } from 'framer-motion'
import { FiStar, FiUser, FiCheckCircle, FiThumbsUp, FiCalendar } from 'react-icons/fi'

const StoreReviews = ({ reviews }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FiStar key={i} className={`w-4 h-4 ${i < rating ? 'fill-current text-yellow-500' : 'text-gray-300 dark:text-gray-600'}`} />
    ))
  }

  // Calculate average rating
  const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-800 dark:text-white">{avgRating.toFixed(1)}</div>
            <div className="flex gap-1 mt-2">{renderStars(Math.round(avgRating))}</div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{reviews.length} reviews</p>
          </div>
          <div className="flex-1 w-full">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = reviews.filter(r => Math.round(r.rating) === star).length
              const percentage = (count / reviews.length) * 100
              return (
                <div key={star} className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 dark:text-gray-300 w-4">{star}</span>
                  <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-amber-500 to-orange-600 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400 w-8">{count}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        {reviews.map((review) => (
          <motion.div
            key={review.id}
            variants={cardVariants}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center text-white font-semibold text-lg flex-shrink-0">
                {review.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-semibold text-gray-800 dark:text-white">{review.name}</h4>
                  {review.verified && (
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs rounded-full">
                      <FiCheckCircle className="w-3 h-3" />
                      Verified Purchase
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex gap-0.5">{renderStars(review.rating)}</div>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <FiCalendar className="w-3 h-3" />
                    {review.date}
                  </span>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="text-xs text-gray-400">Product: {review.product}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{review.comment}</p>
                {review.image && (
                  <img 
                    src={review.image} 
                    alt="Review" 
                    className="mt-3 w-20 h-20 rounded-lg object-cover"
                  />
                )}
                <button className="mt-3 flex items-center gap-1 text-sm text-gray-500 hover:text-amber-600 transition-colors">
                  <FiThumbsUp className="w-4 h-4" />
                  Helpful ({review.helpful})
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default StoreReviews