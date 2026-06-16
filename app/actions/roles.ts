'use server'

import { pool } from '@/lib/db'
import { revalidatePath } from 'next/cache'
import { requirePermission } from '@/lib/auth-utils'
import type { Role } from '@/lib/roles'

// Get all staff members with roles
export async function getStaffMembers() {
  const user = await requirePermission('manage_roles')
  
  const result = await pool.query(
    'SELECT id, name, email, role, "createdAt" FROM "user" ORDER BY "createdAt" DESC'
  )
  
  return result.rows
}

// Update a user's role (admin only)
export async function updateUserRole(userId: string, newRole: Role) {
  const user = await requirePermission('manage_roles')
  
  // Prevent users from removing the last admin
  if (newRole !== 'admin') {
    const adminCount = await pool.query(
      'SELECT COUNT(*) FROM "user" WHERE role = $1',
      ['admin']
    )
    
    const currentUser = await pool.query(
      'SELECT role FROM "user" WHERE id = $1',
      [userId]
    )
    
    if (
      currentUser.rows[0]?.role === 'admin' &&
      parseInt(adminCount.rows[0].count) === 1
    ) {
      throw new Error('Cannot remove the last admin user')
    }
  }
  
  await pool.query(
    'UPDATE "user" SET role = $1, "updatedAt" = NOW() WHERE id = $2',
    [newRole, userId]
  )
  
  revalidatePath('/')
  return { success: true }
}

// Get role permissions for a user
export async function getUserPermissions(userId: string) {
  const user = await requirePermission('manage_roles')
  
  const result = await pool.query(
    'SELECT role FROM "user" WHERE id = $1',
    [userId]
  )
  
  if (result.rows.length === 0) {
    throw new Error('User not found')
  }
  
  return {
    userId,
    role: result.rows[0].role,
  }
}
