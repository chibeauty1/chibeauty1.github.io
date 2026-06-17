import { hasPermission } from '@/lib/roles'
import type { Role } from '@/lib/roles'

interface RoleGuardProps {
  role: Role
  requiredPermission: string
  children: React.ReactNode
  fallback?: React.ReactNode
}

/**
 * Component that renders children only if the user has the required permission
 * Useful for hiding UI elements based on roles
 */
export function RoleGuard({
  role,
  requiredPermission,
  children,
  fallback,
}: RoleGuardProps) {
  if (!hasPermission(role, requiredPermission)) {
    return fallback ? <>{fallback}</> : null
  }

  return <>{children}</>
}

interface RoleGateProps {
  role: Role
  allowedRoles: Role[]
  children: React.ReactNode
  fallback?: React.ReactNode
}

/**
 * Component that renders children only if user's role is in allowedRoles
 */
export function RoleGate({
  role,
  allowedRoles,
  children,
  fallback,
}: RoleGateProps) {
  if (!allowedRoles.includes(role)) {
    return fallback ? <>{fallback}</> : null
  }

  return <>{children}</>
}
