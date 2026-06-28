import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  user: {
    name: 'Shopkeeper Demo',
    email: 'shop@demo.com',
    role: 'shopkeeper',
    avatar: 'SD',
    storeName: 'Demo Store',
    storeLogo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop'
  },
  isAuthenticated: true,
  loading: false,
  error: null,
  isDemoMode: true,
  permissions: [
    'view_dashboard',
    'view_store',
    'manage_store',
    'view_products',
    'manage_products',
    'view_orders',
    'manage_orders',
    'view_customers',
    'manage_customers',
    'view_analytics'
  ]
}

const shopkeeperAuthSlice = createSlice({
  name: 'shopkeeperAuth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = { ...state.user, ...action.payload }
      state.isAuthenticated = true
      state.isDemoMode = false
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      state.permissions = []
      state.isDemoMode = false
    },
    setPermissions: (state, action) => {
      state.permissions = action.payload
    },
    setDemoMode: (state) => {
      state.isDemoMode = true
      state.isAuthenticated = true
      state.user = {
        name: 'Shopkeeper Demo',
        email: 'shop@demo.com',
        role: 'shopkeeper',
        avatar: 'SD',
        storeName: 'Demo Store',
        storeLogo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop'
      }
      state.permissions = [
        'view_dashboard',
        'view_store',
        'manage_store',
        'view_products',
        'manage_products',
        'view_orders',
        'manage_orders',
        'view_customers',
        'manage_customers',
        'view_analytics'
      ]
    }
  }
})

export const { 
  setUser, 
  setLoading, 
  setError, 
  logout, 
  setPermissions,
  setDemoMode
} = shopkeeperAuthSlice.actions

export default shopkeeperAuthSlice.reducer