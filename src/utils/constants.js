export const ORDER_STATUSES = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  PACKED: 'packed',
  DISPATCHED: 'dispatched',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  RETURNED: 'returned',
}

export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  MANAGER: 'manager',
  SHOPKEEPER: 'shopkeeper',
  DELIVERY_BOY: 'delivery_boy',
  SUPPORT_STAFF: 'support_staff',
  FINANCE_MANAGER: 'finance_manager',
  INVENTORY_MANAGER: 'inventory_manager',
  MARKETING_MANAGER: 'marketing_manager',
  CONTENT_MANAGER: 'content_manager',
  HR_MANAGER: 'hr_manager',
  TECHNICAL_SUPPORT: 'technical_support',
}

export const NOTIFICATION_TYPES = {
  ORDER_NEW: 'order_new',
  ORDER_UPDATE: 'order_update',
  LOW_STOCK: 'low_stock',
  NEW_USER: 'new_user',
  PAYMENT: 'payment',
  DELIVERY: 'delivery',
  SYSTEM_ALERT: 'system_alert',
}

export const COLOR_PALETTE = {
  primary: '#3B82F6',
  secondary: '#8B5CF6',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#06B6D4',
}