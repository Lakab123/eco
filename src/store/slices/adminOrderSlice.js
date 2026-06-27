import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  orders: [],
  loading: false,
  error: null,
  totalOrders: 0,
  selectedOrder: null
}

const adminOrderSlice = createSlice({
  name: 'adminOrders',
  initialState,
  reducers: {
    setOrders: (state, action) => {
      state.orders = action.payload
      state.totalOrders = action.payload.length
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setSelectedOrder: (state, action) => {
      state.selectedOrder = action.payload
    },
    updateOrderStatus: (state, action) => {
      const { id, status } = action.payload
      const order = state.orders.find(o => o.id === id)
      if (order) {
        order.status = status
      }
    },
    assignDelivery: (state, action) => {
      const { id, deliveryBoy } = action.payload
      const order = state.orders.find(o => o.id === id)
      if (order) {
        order.deliveryBoy = deliveryBoy
        order.status = 'dispatched'
      }
    }
  }
})

export const { 
  setOrders, 
  setLoading, 
  setError, 
  setSelectedOrder,
  updateOrderStatus,
  assignDelivery
} = adminOrderSlice.actions

export default adminOrderSlice.reducer