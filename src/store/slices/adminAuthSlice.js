// import { createSlice } from '@reduxjs/toolkit'

// const initialState = {
//   user: {
//     name: 'Admin User',
//     email: 'admin@store.com',
//     role: 'admin',
//     avatar: 'AU'
//   },
//   isAuthenticated: true,
//   loading: false,
//   error: null,
//   isDemoMode: true,
//   permissions: [
//     'view_dashboard',
//     'view_analytics',
//     'view_orders',
//     'manage_orders',
//     'view_products',
//     'manage_products',
//     'view_categories',
//     'manage_categories',
//     'view_customers',
//     'manage_customers',
//     'view_reviews',
//     'manage_reviews',
//     'view_inventory',
//     'manage_inventory',
//     'view_coupons',
//     'manage_coupons'
//   ]
// }

// const adminAuthSlice = createSlice({
//   name: 'adminAuth',
//   initialState,
//   reducers: {
//     setUser: (state, action) => {
//       state.user = action.payload
//       state.isAuthenticated = true
//       state.isDemoMode = false
//     },
//     setLoading: (state, action) => {
//       state.loading = action.payload
//     },
//     setError: (state, action) => {
//       state.error = action.payload
//     },
//     logout: (state) => {
//       state.user = null
//       state.isAuthenticated = false
//       state.permissions = []
//       state.isDemoMode = false
//     },
//     setPermissions: (state, action) => {
//       state.permissions = action.payload
//     },
//     setDemoMode: (state) => {
//       state.isDemoMode = true
//       state.isAuthenticated = true
//       state.user = {
//         name: 'Admin Demo',
//         email: 'admin@demo.com',
//         role: 'admin',
//         avatar: 'AD'
//       }
//       state.permissions = [
//         'view_dashboard',
//         'view_analytics',
//         'view_orders',
//         'manage_orders',
//         'view_products',
//         'manage_products',
//         'view_categories',
//         'manage_categories',
//         'view_customers',
//         'manage_customers',
//         'view_reviews',
//         'manage_reviews',
//         'view_inventory',
//         'manage_inventory',
//         'view_coupons',
//         'manage_coupons'
//       ]
//     }
//   }
// })

// export const { 
//   setUser, 
//   setLoading, 
//   setError, 
//   logout, 
//   setPermissions,
//   setDemoMode
// } = adminAuthSlice.actions

// export default adminAuthSlice.reducer
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  user: {
    name: 'Admin User',
    email: 'admin@store.com',
    role: 'admin',
    avatar: 'AU'
  },
  isAuthenticated: true,
  loading: false,
  error: null,
  isDemoMode: true,
  permissions: [
    'view_dashboard',
    'view_analytics',
    'view_orders',
    'manage_orders',
    'view_products',
    'manage_products',
    'view_categories',
    'manage_categories',
    'view_customers',
    'manage_customers',
    'view_reviews',
    'manage_reviews',
    'view_inventory',
    'manage_inventory',
    'view_coupons',
    'manage_coupons'
  ]
}

const adminAuthSlice = createSlice({
  name: 'adminAuth',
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
        name: 'Admin Demo',
        email: 'admin@demo.com',
        role: 'admin',
        avatar: 'AD'
      }
      state.permissions = [
        'view_dashboard',
        'view_analytics',
        'view_orders',
        'manage_orders',
        'view_products',
        'manage_products',
        'view_categories',
        'manage_categories',
        'view_customers',
        'manage_customers',
        'view_reviews',
        'manage_reviews',
        'view_inventory',
        'manage_inventory',
        'view_coupons',
        'manage_coupons'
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
} = adminAuthSlice.actions

export default adminAuthSlice.reducer