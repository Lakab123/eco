import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import HeroAds from './components/HeroAds'
import Stories from './components/Stories'
import ProductSection from './components/ProductSection'
import ProductFilters from './components/ProductFilters'
import ProductGrid from './components/ProductGrid'
import RecentlyViewed from './components/RecentlyViewed'
import Footer from './components/Footer'
import { products, categories } from './data/products'

const Home = () => {
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [activeFilters, setActiveFilters] = useState({})
  const [sortBy, setSortBy] = useState('latest')
  const [viewMode, setViewMode] = useState('grid')
  const [itemsPerRow, setItemsPerRow] = useState(4)
  const [isLoading, setIsLoading] = useState(true)

  // Sample data for sections
  const hotProducts = products.slice(0, 8)
  const featuredProducts = products.slice(4, 12)
  const trendingProducts = products.slice(8, 16)
  const bestSelling = products.slice(2, 10)
  const newArrivals = products.slice(10, 18)
  const recommended = products.slice(6, 14)
  const discountedProducts = products.filter(p => p.discount > 0).slice(0, 8)
  const topRated = products.sort((a, b) => b.rating - a.rating).slice(0, 8)

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setIsLoading(false), 800)
  }, [])

  // Page entrance animation
  const pageVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { duration: 0.6, staggerChildren: 0.1 }
    },
    exit: { opacity: 0 }
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen bg-gray-50 dark:bg-gray-900"
    >
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="pt-20">
        {/* Hero Ads Section */}
        <HeroAds />

        {/* Stories Section */}
        <Stories />

        {/* Product Sections */}
        <div className="container mx-auto px-4">
          {/* Horizontal Scroll Sections */}
          <ProductSection 
            title="🔥 Hot Products" 
            products={hotProducts} 
            layout="horizontal"
            isLoading={isLoading}
          />
          
          <ProductSection 
            title="⭐ Featured Products" 
            products={featuredProducts} 
            layout="horizontal"
            isLoading={isLoading}
          />
          
          <ProductSection 
            title="📈 Trending Now" 
            products={trendingProducts} 
            layout="horizontal"
            isLoading={isLoading}
          />

          {/* Filter and Grid Section */}
          <div className="mt-12">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Filters - Left Side */}
              <div className="lg:w-72 xl:w-80 flex-shrink-0">
                <ProductFilters 
                  categories={categories}
                  onFilterChange={setActiveFilters}
                  onSortChange={setSortBy}
                  onViewModeChange={setViewMode}
                  onItemsPerRowChange={setItemsPerRow}
                />
              </div>

              {/* Products Grid - Right Side */}
              <div className="flex-1">
                <ProductGrid 
                  products={filteredProducts}
                  itemsPerRow={itemsPerRow}
                  viewMode={viewMode}
                  isLoading={isLoading}
                />
              </div>
            </div>
          </div>

          {/* Vertical Grid Sections */}
          <ProductSection 
            title="🏆 Best Selling" 
            products={bestSelling} 
            layout="grid"
            isLoading={isLoading}
          />
          
          <ProductSection 
            title="✨ New Arrivals" 
            products={newArrivals} 
            layout="grid"
            isLoading={isLoading}
          />
          
          <ProductSection 
            title="🎯 Recommended For You" 
            products={recommended} 
            layout="grid"
            isLoading={isLoading}
          />
          
          <ProductSection 
            title="💰 Discount Products" 
            products={discountedProducts} 
            layout="grid"
            isLoading={isLoading}
          />
          
          <ProductSection 
            title="🌟 Top Rated" 
            products={topRated} 
            layout="grid"
            isLoading={isLoading}
          />

          {/* Recently Viewed */}
          <RecentlyViewed products={products.slice(0, 6)} />
        </div>

        {/* Footer */}
        <Footer />
      </main>
    </motion.div>
  )
}

export default Home