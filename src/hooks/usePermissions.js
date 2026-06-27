import { useSelector } from 'react-redux'

export const usePermissions = () => {
  const { permissions } = useSelector(state => state.auth)

  const hasPermission = (requiredPermission) => {
    if (permissions.includes('*')) return true
    return permissions.includes(requiredPermission)
  }

  const hasAnyPermission = (requiredPermissions) => {
    if (permissions.includes('*')) return true
    return requiredPermissions.some(p => permissions.includes(p))
  }

  const hasAllPermissions = (requiredPermissions) => {
    if (permissions.includes('*')) return true
    return requiredPermissions.every(p => permissions.includes(p))
  }

  return { hasPermission, hasAnyPermission, hasAllPermissions, permissions }
}