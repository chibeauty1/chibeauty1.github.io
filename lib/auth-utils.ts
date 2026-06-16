// Utility functions for role-based access control
import { cookies } from 'next/headers'
import { pool } from '@/lib/db'
import { Role, hasPermission } from '@/lib/roles'

export interface UserSession {
  userId: string
  role: Role
  name: string
  email: string
}

// Get the current user's session from cookie
export async function getCurrentUser(): Promise<UserSession | null> {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get('auth.session')?.value

  if (!sessionId) return null

  const result = await pool.query(
    `SELECT u.id, u.role, u.name, u.email FROM "session" s 
     JOIN "user" u ON s."userId" = u.id 
     WHERE s.id = $1 AND s."expiresAt" > NOW()`,
    [sessionId]
  )

  if (result.rows.length === 0) return null

  return {
    userId: result.rows[0].id,
    role: result.rows[0].role as Role,
    name: result.rows[0].name,
    email: result.rows[0].email,
  }
}

// Require authentication - throws if not authenticated
export async function requireAuth(): Promise<UserSession> {
  const user = await getCurrentUser()
  if (!user) throw new Error('Unauthorized')
  return user
}

// Require specific permission - throws if user doesn't have permission
export async function requirePermission(permission: string): Promise<UserSession> {
  const user = await requireAuth()
  if (!hasPermission(user.role, permission)) {
    throw new Error(`Forbidden: Required permission "${permission}"`)
  }
  return user
}

// Require one of multiple permissions
export async function requireAnyPermission(permissions: string[]): Promise<UserSession> {
  const user = await requireAuth()
  if (!permissions.some(p => hasPermission(user.role, p))) {
    throw new Error(`Forbidden: Required one of [${permissions.join(', ')}]`)
  }
  return user
}

// Require all permissions
export async function requireAllPermissions(permissions: string[]): Promise<UserSession> {
  const user = await requireAuth()
  const missing = permissions.filter(p => !hasPermission(user.role, p))
  if (missing.length > 0) {
    throw new Error(`Forbidden: Missing permissions [${missing.join(', ')}]`)
  }
  return user
}
