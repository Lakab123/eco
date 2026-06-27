import { useSelector } from 'react-redux'

export const useAdminPermissions = () => {
  const { permissions } = useSelector(state => state.adminAuth)

  const hasPermission = (requiredPermission) => {
    if (!permissions || permissions.length === 0) return false
    return permissions.includes(requiredPermission)
  }

  const hasAnyPermission = (requiredPermissions) => {
    if (!permissions || permissions.length === 0) return false
    return requiredPermissions.some(p => permissions.includes(p))
  }

  const hasAllPermissions = (requiredPermissions) => {
    if (!permissions || permissions.length === 0) return false
    return requiredPermissions.every(p => permissions.includes(p))
  }

  const canViewDashboard = () => hasPermission('view_dashboard')
  const canViewAnalytics = () => hasPermission('view_analytics')
  const canViewOrders = () => hasPermission('view_orders')
  const canManageOrders = () => hasPermission('manage_orders')
  const canViewProducts = () => hasPermission('view_products')
  const canManageProducts = () => hasPermission('manage_products')
  const canViewCategories = () => hasPermission('view_categories')
  const canManageCategories = () => hasPermission('manage_categories')
  const canViewCustomers = () => hasPermission('view_customers')
  const canManageCustomers = () => hasPermission('manage_customers')
  const canViewReviews = () => hasPermission('view_reviews')
  const canManageReviews = () => hasPermission('manage_reviews')
  const canViewInventory = () => hasPermission('view_inventory')
  const canManageInventory = () => hasPermission('manage_inventory')
  const canViewPromotions = () => hasPermission('view_promotions')
  const canManagePromotions = () => hasPermission('manage_promotions')
  const canViewCoupons = () => hasPermission('view_coupons')
  const canManageCoupons = () => hasPermission('manage_coupons')
  const canViewRefunds = () => hasPermission('view_refunds')
  const canManageRefunds = () => hasPermission('manage_refunds')
  const canViewReturns = () => hasPermission('view_returns')
  const canManageReturns = () => hasPermission('manage_returns')
  const canViewSupport = () => hasPermission('view_support')
  const canManageSupport = () => hasPermission('manage_support')
  const canViewReports = () => hasPermission('view_reports')
  const canViewCalendar = () => hasPermission('view_calendar')
  const canManageTasks = () => hasPermission('manage_tasks')
  const canViewProfile = () => hasPermission('view_profile')
  const canManageProfile = () => hasPermission('manage_profile')
  const canViewNotifications = () => hasPermission('view_notifications')

  return {
    // General
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    permissions,
    
    // Dashboard
    canViewDashboard,
    canViewAnalytics,
    
    // Orders
    canViewOrders,
    canManageOrders,
    
    // Products
    canViewProducts,
    canManageProducts,
    
    // Categories
    canViewCategories,
    canManageCategories,
    
    // Customers
    canViewCustomers,
    canManageCustomers,
    
    // Reviews
    canViewReviews,
    canManageReviews,
    
    // Inventory
    canViewInventory,
    canManageInventory,
    
    // Promotions
    canViewPromotions,
    canManagePromotions,
    
    // Coupons
    canViewCoupons,
    canManageCoupons,
    
    // Refunds
    canViewRefunds,
    canManageRefunds,
    
    // Returns
    canViewReturns,
    canManageReturns,
    
    // Support
    canViewSupport,
    canManageSupport,
    
    // Other
    canViewReports,
    canViewCalendar,
    canManageTasks,
    canViewProfile,
    canManageProfile,
    canViewNotifications,
  }
}

export default useAdminPermissions