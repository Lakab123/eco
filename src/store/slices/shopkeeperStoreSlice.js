import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  store: {
    id: null,
    name: 'TechHub Store',
    slogan: 'Premium Tech Products, Delivered with Care',
    logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop',
    cover: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&h=300&fit=crop',
    rating: 4.8,
    followers: 1234,
    products: 234,
    sales: 5678,
    since: '2020',
    verified: true,
    featured: true,
    trusted: true,
    contact: {
      email: 'info@techhub.com',
      phone: '+1 234 567 890',
      address: '123 Tech Street, Silicon Valley, CA 94025'
    },
    businessHours: 'Mon-Sat: 9:00 AM - 9:00 PM, Sun: 10:00 AM - 6:00 PM',
    deliveryCharges: 'Free delivery on orders over $50',
    returnPolicy: '30-day return policy • Full refund or exchange',
    warranty: '1-year warranty on all products',
    socialLinks: {
      facebook: 'https://facebook.com/techhub',
      instagram: 'https://instagram.com/techhub',
      twitter: 'https://twitter.com/techhub',
      youtube: 'https://youtube.com/techhub',
      tiktok: 'https://tiktok.com/@techhub'
    },
    theme: {
      primaryColor: '#F59E0B',
      secondaryColor: '#F97316',
      accentColor: '#8B5CF6',
      fontFamily: 'Inter',
      layout: 'modern',
      cardStyle: 'rounded',
      buttonStyle: 'gradient'
    },
    sections: [
      { id: 'hero', label: 'Hero Banner', enabled: true },
      { id: 'promotions', label: 'Promotions', enabled: true },
      { id: 'featured', label: 'Featured Products', enabled: true },
      { id: 'categories', label: 'Categories', enabled: true },
      { id: 'products', label: 'Products Grid', enabled: true },
      { id: 'newsletter', label: 'Newsletter', enabled: true }
    ]
  },
  loading: false,
  error: null
}

const shopkeeperStoreSlice = createSlice({
  name: 'shopkeeperStore',
  initialState,
  reducers: {
    setStore: (state, action) => {
      state.store = { ...state.store, ...action.payload }
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    updateStore: (state, action) => {
      state.store = { ...state.store, ...action.payload }
    },
    updateTheme: (state, action) => {
      state.store.theme = { ...state.store.theme, ...action.payload }
    },
    toggleSection: (state, action) => {
      const section = state.store.sections.find(s => s.id === action.payload)
      if (section) {
        section.enabled = !section.enabled
      }
    },
    updateSocialLinks: (state, action) => {
      state.store.socialLinks = { ...state.store.socialLinks, ...action.payload }
    }
  }
})

export const { 
  setStore, 
  setLoading, 
  setError, 
  updateStore,
  updateTheme,
  toggleSection,
  updateSocialLinks
} = shopkeeperStoreSlice.actions

export default shopkeeperStoreSlice.reducer