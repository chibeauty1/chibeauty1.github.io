// Role definitions for the Church CRM
export const ROLES = {
  ADMIN: 'admin',
  STAFF: 'staff',
  VOLUNTEER: 'volunteer',
} as const

export type Role = typeof ROLES[keyof typeof ROLES]

// Define permissions for each role
export const ROLE_PERMISSIONS: Record<Role, string[]> = {
  [ROLES.ADMIN]: [
    'manage_churches',
    'manage_members',
    'manage_follow_ups',
    'view_analytics',
    'manage_staff',
    'manage_roles',
    'view_all_churches',
    'export_data',
  ],
  [ROLES.STAFF]: [
    'manage_churches',
    'manage_members',
    'manage_follow_ups',
    'view_analytics',
    'view_assigned_churches',
  ],
  [ROLES.VOLUNTEER]: [
    'view_members',
    'add_follow_ups',
    'view_assigned_churches',
  ],
}

// Role descriptions for UI
export const ROLE_DESCRIPTIONS: Record<Role, string> = {
  [ROLES.ADMIN]: 'Full access to all features, user management, and settings',
  [ROLES.STAFF]: 'Can manage members, schedule follow-ups, and view analytics',
  [ROLES.VOLUNTEER]: 'Can view members and add follow-up notes',
}

// Check if user has permission
export function hasPermission(role: Role, permission: string): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false
}

// Check if user has any of the specified permissions
export function hasAnyPermission(role: Role, permissions: string[]): boolean {
  return permissions.some(permission => hasPermission(role, permission))
}

// Check if user has all of the specified permissions
export function hasAllPermissions(role: Role, permissions: string[]): boolean {
  return permissions.every(permission => hasPermission(role, permission))
}
