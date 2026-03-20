import type { Access } from 'payload'

export const isSuperAdmin = (user: any): boolean => {
  return user?.role === 'superadmin'
}

export const isAdminOrAbove = (user: any): boolean => {
  return user?.role === 'superadmin' || user?.role === 'admin'
}

// Content is published to public websites — allow unauthenticated reads
export const publicRead: Access = () => true

// Any logged-in user (tenant filtering handled by multi-tenant plugin)
export const authenticated: Access = ({ req: { user } }) => {
  return Boolean(user)
}

// Admin or superadmin only — editor cannot perform this action
export const adminOrAbove: Access = ({ req: { user } }) => {
  if (!user) return false
  return isAdminOrAbove(user)
}

// Superadmin only
export const superAdminOnly: Access = ({ req: { user } }) => {
  if (!user) return false
  return isSuperAdmin(user)
}
