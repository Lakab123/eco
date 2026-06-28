import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import HeroAds from './components/HeroAds'
import Stories from './components/Stories'
import ProductSection from './components/ProductSection'
import ProductFilters from './components/ProductFilters'
import ProductGrid from './components/ProductGrid'
import RecentlyViewed from './components/RecentlyViewed'
import StoreListing from './components/StoreListing'
import Footer from './components/Footer'
import { products, categories } from './data/products'

// Sample stores data
const sampleStores = [
  {
    id: 'techhub',
    name: 'TechHub Store',
    slogan: 'Premium Tech Products',
    logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=200&fit=crop',
    rating: 4.8,
    followers: 5678,
    products: 234,
    verified: true
  },
  {
    id: 'fashion-hub',
    name: 'Fashion Hub',
    slogan: 'Trendy Fashion for Everyone',
    logo: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=200&fit=crop',
    rating: 4.6,
    followers: 3456,
    products: 456,
    verified: true
  },
  {
    id: 'sports-zone',
    name: 'Sports Zone',
    slogan: 'Gear Up for Victory',
    logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=600&h=200&fit=crop',
    rating: 4.7,
    followers: 2345,
    products: 189,
    verified: true
  },
  {
    id: 'home-decor',
    name: 'Home Decor Co',
    slogan: 'Beautiful Spaces, Happy Places',
    logo: 'https://images.unsplash.com/photo-1481437156560-3205f6a55735?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=600&h=200&fit=crop',
    rating: 4.5,
    followers: 1876,
    products: 312,
    verified: false
  }
]

const Home = () => {
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [activeFilters, setActiveFilters] = useState({})
  const [sortBy, setSortBy] = useState('latest')
  const [viewMode, setViewMode] = useState('grid')
  const [itemsPerRow, setItemsPerRow] = useState(4)
  const [isLoading, setIsLoading] = useState(true)

  const hotProducts = products.slice(0, 8)
  const featuredProducts = products.slice(4, 12)
  const trendingProducts = products.slice(8, 16)
  const bestSelling = products.slice(2, 10)
  const newArrivals = products.slice(10, 18)
  const recommended = products.slice(6, 14)
  const discountedProducts = products.filter(p => p.discount > 0).slice(0, 8)
  const topRated = products.sort((a, b) => b.rating - a.rating).slice(0, 8)

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 800)
  }, [])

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
      <Header />

      <main className="pt-20">
        <HeroAds />
        <Stories />

        <div className="container mx-auto px-4">
          {/* Store Listing - Featured Stores */}
          <StoreListing stores={sampleStores} />

          {/* Product Sections */}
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
              <div className="lg:w-72 xl:w-80 flex-shrink-0">
                <ProductFilters 
                  categories={categories}
                  onFilterChange={setActiveFilters}
                  onSortChange={setSortBy}
                  onViewModeChange={setViewMode}
                  onItemsPerRowChange={setItemsPerRow}
                />
              </div>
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

          <RecentlyViewed products={products.slice(0, 6)} />
        </div>

        <Footer />
      </main>
    </motion.div>
  )
}

export default Home