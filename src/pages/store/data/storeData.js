// Store data for multiple stores
export const stores = {
  'techhub': {
    id: 'techhub',
    name: 'TechHub Store',
    slogan: 'Premium Tech Products, Delivered with Care',
    logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&h=400&fit=crop',
    rating: 4.8,
    totalReviews: 1234,
    followers: 5678,
    totalProducts: 234,
    totalSales: 12345,
    verified: true,
    topRated: true,
    responseTime: 'Usually responds within 1 hour',
    businessHours: 'Mon-Sat: 9:00 AM - 9:00 PM, Sun: 10:00 AM - 6:00 PM',
    deliveryInfo: 'Free delivery on orders over $50 • 2-4 business days',
    location: '123 Tech Street, Silicon Valley, CA 94025',
    email: 'info@techhub.com',
    phone: '+1 234 567 890',
    website: 'https://techhub.com',
    about: 'TechHub Store is your premier destination for cutting-edge technology products. We curate the best gadgets and accessories to enhance your digital lifestyle.',
    businessHoursArray: [
      { day: 'Monday', hours: '9:00 AM - 9:00 PM' },
      { day: 'Tuesday', hours: '9:00 AM - 9:00 PM' },
      { day: 'Wednesday', hours: '9:00 AM - 9:00 PM' },
      { day: 'Thursday', hours: '9:00 AM - 9:00 PM' },
      { day: 'Friday', hours: '9:00 AM - 9:00 PM' },
      { day: 'Saturday', hours: '9:00 AM - 9:00 PM' },
      { day: 'Sunday', hours: '10:00 AM - 6:00 PM' },
    ]
  },
  'fashion-hub': {
    id: 'fashion-hub',
    name: 'Fashion Hub',
    slogan: 'Trendy Fashion for Everyone',
    logo: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=400&fit=crop',
    rating: 4.6,
    totalReviews: 856,
    followers: 3456,
    totalProducts: 456,
    totalSales: 8765,
    verified: true,
    topRated: false,
    responseTime: 'Usually responds within 2 hours',
    businessHours: 'Mon-Sun: 10:00 AM - 10:00 PM',
    deliveryInfo: 'Free delivery on orders over $30 • 3-5 business days',
    location: '456 Fashion Ave, New York, NY 10001',
    email: 'info@fashionhub.com',
    phone: '+1 234 567 891',
    website: 'https://fashionhub.com',
    about: 'Fashion Hub brings you the latest trends in fashion. From casual wear to formal attire, we have something for everyone.',
    businessHoursArray: [
      { day: 'Monday', hours: '10:00 AM - 10:00 PM' },
      { day: 'Tuesday', hours: '10:00 AM - 10:00 PM' },
      { day: 'Wednesday', hours: '10:00 AM - 10:00 PM' },
      { day: 'Thursday', hours: '10:00 AM - 10:00 PM' },
      { day: 'Friday', hours: '10:00 AM - 10:00 PM' },
      { day: 'Saturday', hours: '10:00 AM - 10:00 PM' },
      { day: 'Sunday', hours: '10:00 AM - 10:00 PM' },
    ]
  },
  'sports-zone': {
    id: 'sports-zone',
    name: 'Sports Zone',
    slogan: 'Gear Up for Victory',
    logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=1200&h=400&fit=crop',
    rating: 4.7,
    totalReviews: 567,
    followers: 2345,
    totalProducts: 189,
    totalSales: 6543,
    verified: true,
    topRated: true,
    responseTime: 'Usually responds within 30 minutes',
    businessHours: 'Mon-Sat: 8:00 AM - 8:00 PM, Sun: 9:00 AM - 6:00 PM',
    deliveryInfo: 'Free delivery on orders over $40 • 2-3 business days',
    location: '789 Sports Blvd, Los Angeles, CA 90001',
    email: 'info@sportszone.com',
    phone: '+1 234 567 892',
    website: 'https://sportszone.com',
    about: 'Sports Zone is your one-stop shop for all sports equipment and apparel. We equip champions!',
    businessHoursArray: [
      { day: 'Monday', hours: '8:00 AM - 8:00 PM' },
      { day: 'Tuesday', hours: '8:00 AM - 8:00 PM' },
      { day: 'Wednesday', hours: '8:00 AM - 8:00 PM' },
      { day: 'Thursday', hours: '8:00 AM - 8:00 PM' },
      { day: 'Friday', hours: '8:00 AM - 8:00 PM' },
      { day: 'Saturday', hours: '8:00 AM - 8:00 PM' },
      { day: 'Sunday', hours: '9:00 AM - 6:00 PM' },
    ]
  },
  'home-decor': {
    id: 'home-decor',
    name: 'Home Decor Co',
    slogan: 'Beautiful Spaces, Happy Places',
    logo: 'https://images.unsplash.com/photo-1481437156560-3205f6a55735?w=200&h=200&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=1200&h=400&fit=crop',
    rating: 4.5,
    totalReviews: 432,
    followers: 1876,
    totalProducts: 312,
    totalSales: 4321,
    verified: false,
    topRated: false,
    responseTime: 'Usually responds within 3 hours',
    businessHours: 'Mon-Fri: 9:00 AM - 6:00 PM, Sat-Sun: 10:00 AM - 4:00 PM',
    deliveryInfo: 'Free delivery on orders over $75 • 3-7 business days',
    location: '321 Decor Drive, Chicago, IL 60601',
    email: 'info@homedecor.com',
    phone: '+1 234 567 893',
    website: 'https://homedecor.com',
    about: 'Home Decor Co helps you create the home of your dreams with our curated collection of furniture and decor.',
    businessHoursArray: [
      { day: 'Monday', hours: '9:00 AM - 6:00 PM' },
      { day: 'Tuesday', hours: '9:00 AM - 6:00 PM' },
      { day: 'Wednesday', hours: '9:00 AM - 6:00 PM' },
      { day: 'Thursday', hours: '9:00 AM - 6:00 PM' },
      { day: 'Friday', hours: '9:00 AM - 6:00 PM' },
      { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
      { day: 'Sunday', hours: '10:00 AM - 4:00 PM' },
    ]
  }
}

// Categories data
export const categories = [
  { id: 1, name: 'Electronics', icon: '💻', count: 45 },
  { id: 2, name: 'Fashion', icon: '👕', count: 67 },
  { id: 3, name: 'Shoes', icon: '👟', count: 34 },
  { id: 4, name: 'Beauty', icon: '💄', count: 23 },
  { id: 5, name: 'Home & Kitchen', icon: '🏠', count: 56 },
  { id: 6, name: 'Sports', icon: '⚽', count: 28 },
  { id: 7, name: 'Books', icon: '📚', count: 45 },
  { id: 8, name: 'Accessories', icon: '⌚', count: 67 },
]

// Products data
export const products = [
  { id: 1, name: 'Premium Wireless Headphones', price: 299.99, discount: 20, rating: 4.8, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', description: 'High-quality wireless headphones with noise cancellation', categoryId: 1 },
  { id: 2, name: 'Smart Watch Pro', price: 399.99, discount: 15, rating: 4.6, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', description: 'Advanced smart watch with health monitoring', categoryId: 1 },
  { id: 3, name: 'Organic Cotton T-Shirt', price: 29.99, discount: 0, rating: 4.3, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop', description: 'Comfortable organic cotton t-shirt', categoryId: 2 },
  { id: 4, name: 'Gaming Keyboard RGB', price: 149.99, discount: 25, rating: 4.7, image: 'https://images.unsplash.com/photo-1618384887929-16ec33f2b5fe?w=400&h=400&fit=crop', description: 'Mechanical gaming keyboard with RGB lighting', categoryId: 1 },
  { id: 5, name: 'Leather Wallet', price: 49.99, discount: 10, rating: 4.1, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop', description: 'Premium genuine leather wallet', categoryId: 8 },
  { id: 6, name: 'Wireless Mouse', price: 79.99, discount: 0, rating: 4.4, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop', description: 'Ergonomic wireless mouse', categoryId: 1 },
  { id: 7, name: 'Running Shoes', price: 89.99, discount: 15, rating: 4.5, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', description: 'Comfortable running shoes', categoryId: 3 },
  { id: 8, name: 'Backpack', price: 59.99, discount: 0, rating: 4.2, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop', description: 'Durable backpack with multiple compartments', categoryId: 8 },
  { id: 9, name: 'Bluetooth Speaker', price: 129.99, discount: 30, rating: 4.9, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop', description: 'Portable Bluetooth speaker', categoryId: 1 },
  { id: 10, name: 'Smartphone Case', price: 19.99, discount: 0, rating: 4.0, image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=400&fit=crop', description: 'Protective phone case', categoryId: 8 },
  { id: 11, name: 'Sunglasses', price: 149.99, discount: 20, rating: 4.3, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop', description: 'Polarized sunglasses with UV protection', categoryId: 8 },
  { id: 12, name: 'Yoga Mat', price: 34.99, discount: 10, rating: 4.7, image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&h=400&fit=crop', description: 'Non-slip yoga mat', categoryId: 6 },
]

// Ads data - EXPORTED
export const ads = [
  { id: 1, title: 'Summer Sale Extravaganza', description: 'Up to 70% off on selected items', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&h=300&fit=crop', offer: '🔥 70% OFF', cta: 'Shop Now', expiry: '2 days left' },
  { id: 2, title: 'New Arrivals 2024', description: 'Discover the latest trends in fashion', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=600&h=300&fit=crop', offer: '✨ New Collection', cta: 'Explore', expiry: '5 days left' },
  { id: 3, title: 'Tech Fest 2024', description: 'Exclusive deals on latest gadgets', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=300&fit=crop', offer: '⚡ Flash Sale', cta: 'View Offers', expiry: '1 day left' },
]

// Events data - EXPORTED
export const events = [
  { id: 1, title: 'Product Launch: Smart Watch 2024', description: 'Join us for the exclusive launch of our new smart watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=300&fit=crop', date: 'Dec 25, 2024', interested: 234 },
  { id: 2, title: 'Live Sale Event', description: 'Get exclusive discounts during our live sale event', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=600&h=300&fit=crop', date: 'Dec 30, 2024', interested: 567 },
  { id: 3, title: 'Festival Giveaway', description: 'Win exciting prizes in our festival giveaway', image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=600&h=300&fit=crop', date: 'Jan 1, 2025', interested: 890 },
]

// Offers data - EXPORTED
export const offers = [
  { id: 1, title: 'Flash Sale', description: 'Limited time offers on selected items', discount: '50% OFF', badge: '🔥 FLASH SALE', type: 'flash-sale', validUntil: 'Dec 31, 2024' },
  { id: 2, title: 'Mega Discount', description: 'Save big on premium products', discount: '70% OFF', badge: '🎯 MEGA DISCOUNT', type: 'mega-discount', validUntil: 'Jan 15, 2025' },
  { id: 3, title: 'Buy One Get One', description: 'Buy any item and get one free', discount: 'BOGO', badge: '🎁 BOGO OFFER', type: 'bogo', validUntil: 'Jan 30, 2025' },
]

// Reviews data - EXPORTED
export const reviews = [
  { id: 1, name: 'John Doe', rating: 5, comment: 'Excellent product! Sound quality is amazing. Highly recommend!', date: '2024-12-15', product: 'Wireless Headphones', verified: true, helpful: 23 },
  { id: 2, name: 'Jane Smith', rating: 4, comment: 'Good watch but battery life could be better. Overall satisfied.', date: '2024-12-14', product: 'Smart Watch Pro', verified: true, helpful: 12 },
  { id: 3, name: 'Robert Johnson', rating: 5, comment: 'Best keyboard I\'ve ever used! The RGB lighting is awesome.', date: '2024-12-13', product: 'Gaming Keyboard', verified: true, helpful: 34 },
  { id: 4, name: 'Emily Davis', rating: 3, comment: 'Average quality, expected better for the price.', date: '2024-12-12', product: 'Organic T-Shirt', verified: true, helpful: 5 },
  { id: 5, name: 'Michael Wilson', rating: 5, comment: 'Amazing product! Fast delivery and great quality.', date: '2024-12-11', product: 'Bluetooth Speaker', verified: true, helpful: 45 },
]

// Helper functions - EXPORTED
export const getStoreById = (storeId) => {
  return stores[storeId] || stores['techhub']
}

export const getProductsByStore = (storeId) => {
  // In a real app, this would filter products by store ID
  // For demo, return all products
  return products
}

export const getCategoriesByStore = (storeId) => {
  // In a real app, this would filter categories by store
  return categories
}

// Default export for convenience
export default {
  stores,
  categories,
  products,
  ads,
  events,
  offers,
  reviews,
  getStoreById,
  getProductsByStore,
  getCategoriesByStore
}