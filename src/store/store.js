import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import orderReducer from './slices/orderSlice'
import notificationReducer from './slices/notificationSlice'
import adminAuthReducer from './slices/adminAuthSlice'
import adminOrderReducer from './slices/adminOrderSlice'
import adminProductReducer from './slices/adminProductSlice'
import adminChatReducer from './slices/adminChatSlice'
import shopkeeperAuthReducer from './slices/shopkeeperAuthSlice'
import shopkeeperStoreReducer from './slices/shopkeeperStoreSlice'
import shopkeeperProductReducer from './slices/shopkeeperProductSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    orders: orderReducer,
    notifications: notificationReducer,
    adminAuth: adminAuthReducer,
    adminOrders: adminOrderReducer,
    adminProducts: adminProductReducer,
    adminChat: adminChatReducer,
    shopkeeperAuth: shopkeeperAuthReducer,
    shopkeeperStore: shopkeeperStoreReducer,
    shopkeeperProducts: shopkeeperProductReducer,
  }
})

export default store