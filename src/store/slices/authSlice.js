import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  user: {
    name: 'Demo User',
    email: 'demo@store.com',
    role: 'super_admin',
    avatar: 'DU'
  },
  isAuthenticated: true,
  loading: false,
  error: null,
  permissions: ['*'],
  isDemoMode: true,
  userType: 'admin' // 'admin' or 'customer'
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload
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
    setDemoMode: (state, action) => {
      const { userType = 'admin' } = action.payload || {}
      state.isDemoMode = true
      state.isAuthenticated = true
      state.userType = userType
      
      if (userType === 'customer') {
        state.user = {
          name: 'Customer Demo',
          email: 'customer@demo.com',
          role: 'customer',
          avatar: 'CD'
        }
        state.permissions = ['view_products', 'add_to_cart', 'checkout']
      } else {
        state.user = {
          name: 'Demo User',
          email: 'demo@store.com',
          role: 'super_admin',
          avatar: 'DU'
        }
        state.permissions = ['*']
      }
    },
    switchToCustomer: (state) => {
      state.userType = 'customer'
      state.user = {
        name: 'Customer Demo',
        email: 'customer@demo.com',
        role: 'customer',
        avatar: 'CD'
      }
      state.permissions = ['view_products', 'add_to_cart', 'checkout']
      state.isDemoMode = true
      state.isAuthenticated = true
    },
    switchToAdmin: (state) => {
      state.userType = 'admin'
      state.user = {
        name: 'Demo User',
        email: 'demo@store.com',
        role: 'super_admin',
        avatar: 'DU'
      }
      state.permissions = ['*']
      state.isDemoMode = true
      state.isAuthenticated = true
    }
  },
})

export const { 
  setUser, 
  setLoading, 
  setError, 
  logout, 
  setPermissions, 
  setDemoMode,
  switchToCustomer,
  switchToAdmin
} = authSlice.actions
export default authSlice.reducer