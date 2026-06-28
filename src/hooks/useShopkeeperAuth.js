import { useSelector, useDispatch } from 'react-redux'
import { 
  setUser, 
  logout, 
  setPermissions,
  setDemoMode
} from '../store/slices/shopkeeperAuthSlice'

export const useShopkeeperAuth = () => {
  const dispatch = useDispatch()
  
  // Safe selector with fallback
  const authState = useSelector(state => state.shopkeeperAuth) || {}
  const { 
    user = null, 
    isAuthenticated = false, 
    loading = false, 
    permissions = [], 
    isDemoMode = false 
  } = authState

  const login = (userData) => {
    dispatch(setUser(userData))
    const rolePermissions = getShopkeeperPermissions()
    dispatch(setPermissions(rolePermissions))
  }

  const logoutUser = () => {
    dispatch(logout())
    localStorage.removeItem('shopkeeperToken')
  }

  const enableDemoMode = () => {
    dispatch(setDemoMode())
  }

  return {
    user,
    isAuthenticated,
    loading,
    permissions,
    isDemoMode,
    login,
    logout: logoutUser,
    enableDemoMode,
  }
}

const getShopkeeperPermissions = () => {
  return [
    'view_dashboard',
    'view_store',
    'manage_store',
    'view_products',
    'manage_products',
    'view_categories',
    'manage_categories',
    'view_orders',
    'manage_orders',
    'view_customers',
    'manage_customers',
    'view_ads',
    'manage_ads',
    'view_events',
    'manage_events',
    'view_offers',
    'manage_offers',
    'view_reviews',
    'manage_reviews',
    'view_inventory',
    'manage_inventory',
    'view_analytics',
    'view_reports',
    'view_coupons',
    'manage_coupons',
    'view_messages',
    'manage_messages',
    'view_notifications',
    'view_profile',
    'manage_profile',
    'view_settings',
    'manage_settings'
  ]
}