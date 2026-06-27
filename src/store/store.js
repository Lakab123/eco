// import { configureStore } from '@reduxjs/toolkit'
// import authReducer from './slices/authSlice'
// import orderReducer from './slices/orderSlice'
// import notificationReducer from './slices/notificationSlice'

// export const store = configureStore({
//   reducer: {
//     auth: authReducer,
//     orders: orderReducer,
//     notifications: notificationReducer,
//   },
// })

// export default store
import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import orderReducer from './slices/orderSlice'
import notificationReducer from './slices/notificationSlice'
import adminAuthReducer from './slices/adminAuthSlice'
import adminOrderReducer from './slices/adminOrderSlice'
import adminProductReducer from './slices/adminProductSlice'
import adminChatReducer from './slices/adminChatSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    orders: orderReducer,
    notifications: notificationReducer,
    adminAuth: adminAuthReducer,
    adminOrders: adminOrderReducer,
    adminProducts: adminProductReducer,
    adminChat: adminChatReducer,
  }
})

export default store