import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import StoreHeader from './components/StoreHeader'
import StoreNavigation from './components/StoreNavigation'
import StoreHighlights from './components/StoreHighlights'
import SponsoredAds from './components/SponsoredAds'
import EventsSection from './components/EventsSection'
import OffersSection from './components/OffersSection'
import CategoryCabinet from './components/CategoryCabinet'
import ProductFilters from './components/ProductFilters'
import ProductGrid from './components/ProductGrid'
import StoreReviews from './components/StoreReviews'
import AboutStore from './components/AboutStore'
import RecommendationSection from './components/RecommendationSection'
import StoreFooter from './components/StoreFooter'
import { 
  getStoreById, 
  getProductsByStore,
  getCategoriesByStore,
  ads, 
  events, 
  offers, 
  reviews 
} from './data/storeData'

const StorePage = () => {
  const { storeId } = useParams()
  const [activeTab, setActiveTab] = useState('home')
  const [filteredProducts, setFilteredProducts] = useState([])
  const [activeFilters, setActiveFilters] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  const [isFollowing, setIsFollowing] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  // Get store data based on storeId
  const store = getStoreById(storeId)
  const products = getProductsByStore(storeId)
  const categories = getCategoriesByStore(storeId)

  useEffect(() => {
    setFilteredProducts(products)
    setIsLoading(false)
  }, [storeId])

  const handleFilterChange = (filters) => {
    setActiveFilters(filters)
    let filtered = [...products]
    // Apply filter logic here
    setFilteredProducts(filtered)
  }

  const pageVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.1
      }
    },
    exit: { 
      opacity: 0, 
      y: -30,
      transition: { duration: 0.4 }
    }
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"
    >
      <StoreHeader 
        store={store}
        isFollowing={isFollowing}
        setIsFollowing={setIsFollowing}
        isLiked={isLiked}
        setIsLiked={setIsLiked}
      />

      <StoreNavigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              <StoreHighlights />
              <SponsoredAds ads={ads} />
              <EventsSection events={events} />
              <OffersSection offers={offers} />
              
              {categories.map((category) => (
                <CategoryCabinet 
                  key={category.id}
                  category={category}
                  products={products.filter(p => p.categoryId === category.id)}
                  isLoading={isLoading}
                />
              ))}
              
              <RecommendationSection products={products.slice(0, 8)} />
            </motion.div>
          )}

          {activeTab === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col lg:flex-row gap-8"
            >
              <div className="lg:w-72 flex-shrink-0">
                <ProductFilters 
                  categories={categories}
                  onFilterChange={handleFilterChange}
                />
              </div>
              <div className="flex-1">
                <ProductGrid 
                  products={filteredProducts}
                  isLoading={isLoading}
                />
              </div>
            </motion.div>
          )}

          {activeTab === 'reviews' && (
            <motion.div
              key="reviews"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <StoreReviews reviews={reviews} />
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <AboutStore store={store} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <StoreFooter store={store} />
    </motion.div>
  )
}

export default StorePage