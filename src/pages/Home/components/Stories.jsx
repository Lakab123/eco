import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiClock, FiChevronRight, FiX, FiPlay } from 'react-icons/fi'

const Stories = () => {
  const [selectedStory, setSelectedStory] = useState(null)
  const [isViewing, setIsViewing] = useState(false)
  const [progress, setProgress] = useState(0)
  const scrollRef = useRef(null)

  const stories = [
    {
      id: 1,
      title: 'Flash Sale',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=300&h=300&fit=crop',
      color: 'from-red-500 to-orange-500',
      type: 'flash-sale',
      expiry: '2h 30m left',
      badge: '🔥 50% OFF'
    },
    {
      id: 2,
      title: 'Mega Discount',
      image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=300&h=300&fit=crop',
      color: 'from-blue-500 to-purple-500',
      type: 'mega-discount',
      expiry: '5h 15m left',
      badge: '🎯 Up to 70%'
    },
    {
      id: 3,
      title: 'Limited Time',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=300&fit=crop',
      color: 'from-green-500 to-teal-500',
      type: 'limited-time',
      expiry: '1d 8h left',
      badge: '⏰ Limited'
    },
    {
      id: 4,
      title: 'Festival Event',
      image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=300&h=300&fit=crop',
      color: 'from-pink-500 to-rose-500',
      type: 'festival',
      expiry: '3d 12h left',
      badge: '🎉 Festival'
    },
    {
      id: 5,
      title: 'New Arrivals',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=300&fit=crop',
      color: 'from-indigo-500 to-purple-500',
      type: 'new-arrivals',
      expiry: '6d 4h left',
      badge: '✨ New'
    },
    {
      id: 6,
      title: 'Seasonal Promo',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=300&fit=crop',
      color: 'from-yellow-500 to-orange-500',
      type: 'seasonal',
      expiry: '2d 6h left',
      badge: '🌿 Seasonal'
    },
    {
      id: 7,
      title: 'Exclusive Deals',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=300&h=300&fit=crop',
      color: 'from-purple-500 to-pink-500',
      type: 'exclusive',
      expiry: '4d 18h left',
      badge: '💎 Exclusive'
    }
  ]

  const handleStoryClick = (story) => {
    setSelectedStory(story)
    setIsViewing(true)
    setProgress(0)
  }

  const closeStory = () => {
    setIsViewing(false)
    setTimeout(() => setSelectedStory(null), 300)
  }

  // Simulate story progress
  if (isViewing && selectedStory) {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          closeStory()
          return 100
        }
        return prev + 2
      })
    }, 100)
  }

  return (
    <>
      <section className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">
            📸 Events & Offers
          </h2>
          <button className="text-sm text-blue-600 hover:underline font-medium">
            View All
          </button>
        </div>

        <div className="relative">
          <div 
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {stories.map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="flex-shrink-0 cursor-pointer"
                onClick={() => handleStoryClick(story)}
              >
                <div className="relative w-20 sm:w-24 md:w-28">
                  {/* Story Ring */}
                  <div className={`p-1 rounded-full bg-gradient-to-r ${story.color}`}>
                    <div className="bg-white dark:bg-gray-900 rounded-full p-0.5">
                      <div 
                        className="w-18 h-18 sm:w-22 sm:h-22 md:w-26 md:h-26 rounded-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${story.image})` }}
                      />
                    </div>
                  </div>
                  
                  {/* Badge */}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-gradient-to-r from-red-500 to-orange-500 text-white text-[10px] font-bold rounded-full whitespace-nowrap">
                    {story.badge}
                  </div>
                </div>
                
                <p className="text-xs text-center text-gray-700 dark:text-gray-300 mt-3 truncate max-w-[80px]">
                  {story.title}
                </p>
                <div className="flex items-center justify-center gap-1 mt-0.5">
                  <FiClock className="w-3 h-3 text-gray-400" />
                  <span className="text-[10px] text-gray-400">{story.expiry}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Viewer Modal */}
      <AnimatePresence>
        {isViewing && selectedStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={closeStory}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-md w-full bg-white dark:bg-gray-800 rounded-3xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Progress Bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-white/20 z-10">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                />
              </div>

              {/* Close Button */}
              <button
                onClick={closeStory}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>

              {/* Story Content */}
              <div 
                className="h-[600px] bg-cover bg-center"
                style={{ backgroundImage: `url(${selectedStory.image})` }}
              >
                <div className={`h-full bg-gradient-to-t ${selectedStory.color} opacity-60`} />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium mb-2">
                    {selectedStory.badge}
                  </div>
                  <h3 className="text-2xl font-bold">{selectedStory.title}</h3>
                  <p className="text-white/90 mt-1">{selectedStory.expiry}</p>
                  <button className="mt-4 px-6 py-2 bg-white text-gray-900 rounded-xl font-semibold hover:shadow-xl transition-all flex items-center gap-2">
                    <FiPlay className="w-4 h-4" />
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  )
}

export default Stories