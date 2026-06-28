// import { useSelector, useDispatch } from 'react-redux'
// import { 
//   setUser, 
//   logout, 
//   setPermissions, 
//   setDemoMode,
//   switchToCustomer,
//   switchToAdmin
// } from '../store/slices/authSlice'

// export const useAuth = () => {
//   const dispatch = useDispatch()
//   const { user, isAuthenticated, loading, permissions, isDemoMode, userType } = useSelector(state => state.auth)

//   const login = (userData) => {
//     dispatch(setUser(userData))
//     const rolePermissions = getPermissionsByRole(userData.role)
//     dispatch(setPermissions(rolePermissions))
//   }

//   const logoutUser = () => {
//     dispatch(logout())
//     localStorage.removeItem('token')
//   }

//   const enableDemoMode = (userType = 'admin') => {
//     dispatch(setDemoMode({ userType }))
//   }

//   const switchToCustomerMode = () => {
//     dispatch(switchToCustomer())
//   }

//   const switchToAdminMode = () => {
//     dispatch(switchToAdmin())
//   }

//   return {
//     user,
//     isAuthenticated,
//     loading,
//     permissions,
//     isDemoMode,
//     userType,
//     login,
//     logout: logoutUser,
//     enableDemoMode,
//     switchToCustomerMode,
//     switchToAdminMode,
//   }
// }

// const getPermissionsByRole = (role) => {
//   const permissions = {
//     super_admin: ['*'],
//     customer: ['view_products', 'add_to_cart', 'checkout'],
//     manager: ['dashboard', 'orders', 'products', 'customers', 'shopkeepers', 'delivery-boys'],
//     shopkeeper: ['dashboard', 'products', 'orders', 'inventory'],
//     delivery_boy: ['dashboard', 'orders'],
//     support_staff: ['dashboard', 'customers', 'tickets'],
//     finance_manager: ['dashboard', 'finance', 'reports'],
//     inventory_manager: ['dashboard', 'products', 'inventory'],
//     marketing_manager: ['dashboard', 'coupons', 'promotions'],
//     content_manager: ['dashboard', 'cms', 'banners'],
//     hr_manager: ['dashboard', 'staff', 'attendance'],
//     technical_support: ['dashboard', 'monitoring', 'errors'],
//   }
//   return permissions[role] || []
// }
import { useSelector, useDispatch } from 'react-redux'
import { 
  setUser, 
  logout, 
  setPermissions, 
  setDemoMode,
  switchToCustomer,
  switchToAdmin
} from '../store/slices/authSlice'

export const useAuth = () => {
  const dispatch = useDispatch()
  
  // Safe selector with fallback
  const authState = useSelector(state => state.auth) || {}
  const { 
    user = null, 
    isAuthenticated = false, 
    loading = false, 
    permissions = [], 
    isDemoMode = false,
    userType = 'customer'
  } = authState

  const login = (userData) => {
    dispatch(setUser(userData))
    const rolePermissions = getPermissionsByRole(userData.role)
    dispatch(setPermissions(rolePermissions))
  }

  const logoutUser = () => {
    dispatch(logout())
    localStorage.removeItem('token')
  }

  const enableDemoMode = (userType = 'admin') => {
    dispatch(setDemoMode({ userType }))
  }

  const switchToCustomerMode = () => {
    dispatch(switchToCustomer())
  }

  const switchToAdminMode = () => {
    dispatch(switchToAdmin())
  }

  return {
    user,
    isAuthenticated,
    loading,
    permissions,
    isDemoMode,
    userType,
    login,
    logout: logoutUser,
    enableDemoMode,
    switchToCustomerMode,
    switchToAdminMode,
  }
}

const getPermissionsByRole = (role) => {
  const permissions = {
    super_admin: ['*'],
    customer: ['view_products', 'add_to_cart', 'checkout'],
    manager: ['dashboard', 'orders', 'products', 'customers', 'shopkeepers', 'delivery-boys'],
    shopkeeper: ['dashboard', 'products', 'orders', 'inventory'],
    delivery_boy: ['dashboard', 'orders'],
    support_staff: ['dashboard', 'customers', 'tickets'],
    finance_manager: ['dashboard', 'finance', 'reports'],
    inventory_manager: ['dashboard', 'products', 'inventory'],
    marketing_manager: ['dashboard', 'coupons', 'promotions'],
    content_manager: ['dashboard', 'cms', 'banners'],
    hr_manager: ['dashboard', 'staff', 'attendance'],
    technical_support: ['dashboard', 'monitoring', 'errors'],
  }
  return permissions[role] || []
}