import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  products: [],
  loading: false,
  error: null,
  totalProducts: 0,
  selectedProduct: null,
  categories: [
    { id: 1, name: 'Electronics', count: 45 },
    { id: 2, name: 'Fashion', count: 67 },
    { id: 3, name: 'Wearables', count: 23 },
    { id: 4, name: 'Accessories', count: 89 }
  ]
}

const shopkeeperProductSlice = createSlice({
  name: 'shopkeeperProducts',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload
      state.totalProducts = action.payload.length
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload
    },
    addProduct: (state, action) => {
      state.products.unshift(action.payload)
      state.totalProducts += 1
    },
    updateProduct: (state, action) => {
      const index = state.products.findIndex(p => p.id === action.payload.id)
      if (index !== -1) {
        state.products[index] = action.payload
      }
    },
    deleteProduct: (state, action) => {
      state.products = state.products.filter(p => p.id !== action.payload)
      state.totalProducts -= 1
    },
    archiveProduct: (state, action) => {
      const product = state.products.find(p => p.id === action.payload)
      if (product) {
        product.status = 'archived'
      }
    },
    restoreProduct: (state, action) => {
      const product = state.products.find(p => p.id === action.payload)
      if (product) {
        product.status = 'active'
      }
    }
  }
})

export const { 
  setProducts, 
  setLoading, 
  setError, 
  setSelectedProduct,
  addProduct,
  updateProduct,
  deleteProduct,
  archiveProduct,
  restoreProduct
} = shopkeeperProductSlice.actions

export default shopkeeperProductSlice.reducer