import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  products: [],
  loading: false,
  error: null,
  totalProducts: 0,
  selectedProduct: null
}

const adminProductSlice = createSlice({
  name: 'adminProducts',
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
  archiveProduct,
  restoreProduct
} = adminProductSlice.actions

export default adminProductSlice.reducer