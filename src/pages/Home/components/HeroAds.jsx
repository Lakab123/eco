import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiClock, FiTrendingUp } from 'react-icons/fi'

const HeroAds = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const ads = [
    {
      id: 1,
      title: 'Summer Sale Extravaganza',
      description: 'Up to 70% off on selected items. Limited time offer!',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=400&fit=crop',
      cta: 'Shop Now',
      sponsor: 'Sponsored',
      color: 'from-blue-600 to-purple-600'
    },
    {
      id: 2,
      title: 'New Arrivals 2024',
      description: 'Discover the latest trends in fashion and electronics',
      image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200&h=400&fit=crop',
      cta: 'Explore Collection',
      sponsor: 'Sponsored',
      color: 'from-pink-600 to-orange-600'
    },
    {
      id: 3,
      title: 'Tech Fest 2024',
      description: 'Exclusive deals on latest gadgets and accessories',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&h=400&fit=crop',
      cta: 'View Offers',
      sponsor: 'Sponsored',
      color: 'from-green-600 to-teal-600'
    }
  ]

  useEffect(() => {
    let interval
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % ads.length)
      }, 5000)
    }
    return () => clearInterval(interval)
  }, [isAutoPlaying, ads.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % ads.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 3000)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + ads.length) % ads.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 3000)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 3000)
  }

  return (
    <section className="container mx-auto px-4 mt-4">
      <div className="relative overflow-hidden rounded-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
            className="relative h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden"
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${ads[currentSlide].image})` }}
            />
            
            {/* Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-r ${ads[currentSlide].color} opacity-80`} />
            
            {/* Content */}
            <div className="relative h-full flex items-center px-6 sm:px-12 lg:px-16">
              <div className="max-w-2xl">
                {/* Sponsored Label */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-medium mb-4"
                >
                  <FiTrendingUp className="w-3 h-3" />
                  {ads[currentSlide].sponsor}
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-2"
                >
                  {ads[currentSlide].title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-white/90 text-sm sm:text-base lg:text-lg mb-6 max-w-md"
                >
                  {ads[currentSlide].description}
                </motion.p>

                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-white text-gray-900 rounded-xl font-semibold hover:shadow-xl transition-all"
                >
                  {ads[currentSlide].cta}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all"
        >
          <FiChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all"
        >
          <FiChevronRight className="w-6 h-6" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {ads.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                currentSlide === index 
                  ? 'w-8 bg-white' 
                  : 'bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Timer Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
          <motion.div
            key={currentSlide}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 5, ease: 'linear' }}
            className="h-full bg-white rounded-full"
            onAnimationComplete={() => {
              if (isAutoPlaying) {
                setCurrentSlide((prev) => (prev + 1) % ads.length)
              }
            }}
          />
        </div>
      </div>
    </section>
  )
}

export default HeroAds