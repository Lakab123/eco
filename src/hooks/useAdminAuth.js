// import { useSelector, useDispatch } from 'react-redux'
// import { 
//   setUser, 
//   logout, 
//   setPermissions,
//   setDemoMode
// } from '../store/slices/adminAuthSlice'

// export const useAdminAuth = () => {
//   const dispatch = useDispatch()
//   const { user, isAuthenticated, loading, permissions, isDemoMode } = useSelector(state => state.adminAuth)

//   const login = (userData) => {
//     dispatch(setUser(userData))
//     const rolePermissions = getAdminPermissions(userData.role)
//     dispatch(setPermissions(rolePermissions))
//   }

//   const logoutUser = () => {
//     dispatch(logout())
//     localStorage.removeItem('adminToken')
//   }

//   const enableDemoMode = () => {
//     dispatch(setDemoMode())
//   }

//   return {
//     user,
//     isAuthenticated,
//     loading,
//     permissions,
//     isDemoMode,
//     login,
//     logout: logoutUser,
//     enableDemoMode,
//   }
// }

// const getAdminPermissions = (role) => {
//   const permissions = {
//     admin: [
//       'view_dashboard',
//       'view_analytics',
//       'view_orders',
//       'manage_orders',
//       'view_products',
//       'manage_products',
//       'view_categories',
//       'manage_categories',
//       'view_customers',
//       'manage_customers',
//       'view_reviews',
//       'manage_reviews',
//       'view_inventory',
//       'manage_inventory',
//       'view_promotions',
//       'manage_promotions',
//       'view_coupons',
//       'manage_coupons',
//       'view_refunds',
//       'manage_refunds',
//       'view_returns',
//       'manage_returns',
//       'view_support',
//       'manage_support',
//       'view_reports',
//       'view_calendar',
//       'manage_tasks',
//       'view_profile',
//       'manage_profile',
//       'view_notifications'
//     ]
//   }
//   return permissions[role] || []
// }
import { useSelector, useDispatch } from 'react-redux'
import { 
  setUser, 
  logout, 
  setPermissions,
  setDemoMode
} from '../store/slices/adminAuthSlice'

export const useAdminAuth = () => {
  const dispatch = useDispatch()
  
  // Safe selector with fallback
  const authState = useSelector(state => state.adminAuth) || {}
  const { 
    user = null, 
    isAuthenticated = false, 
    loading = false, 
    permissions = [], 
    isDemoMode = false 
  } = authState

  const login = (userData) => {
    dispatch(setUser(userData))
    const rolePermissions = getAdminPermissions(userData.role)
    dispatch(setPermissions(rolePermissions))
  }

  const logoutUser = () => {
    dispatch(logout())
    localStorage.removeItem('adminToken')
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

const getAdminPermissions = (role) => {
  const permissions = {
    admin: [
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
      'view_promotions',
      'manage_promotions',
      'view_coupons',
      'manage_coupons',
      'view_refunds',
      'manage_refunds',
      'view_returns',
      'manage_returns',
      'view_support',
      'manage_support',
      'view_reports',
      'view_calendar',
      'manage_tasks',
      'view_profile',
      'manage_profile',
      'view_notifications'
    ]
  }
  return permissions[role] || []
}