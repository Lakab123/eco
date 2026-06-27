import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

const ProtectedRoute = ({ requiredPermissions = [], requireAuth = true }) => {
  const { isAuthenticated, permissions } = useAuth()

  // If authentication is not required, allow access
  if (!requireAuth) {
    return <Outlet />
  }

  // Check authentication
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // Check permissions
  if (requiredPermissions.length > 0) {
    const hasAccess = permissions.includes('*') || 
      requiredPermissions.some(p => permissions.includes(p))
    
    if (!hasAccess) {
      return <Navigate to="/admin/dashboard" replace />
    }
  }

  return <Outlet />
}

export default ProtectedRoute