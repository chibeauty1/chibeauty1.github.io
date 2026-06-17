'use client'

import { useState, useEffect } from 'react'
import { getStaffMembers, updateUserRole } from '@/app/actions/roles'
import { ROLES, ROLE_DESCRIPTIONS } from '@/lib/roles'

export function RoleManagementModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [staff, setStaff] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [updating, setUpdating] = useState<string | null>(null)

  useEffect(() => {
    if (isOpen) {
      loadStaff()
    }
  }, [isOpen])

  async function loadStaff() {
    try {
      setLoading(true)
      const data = await getStaffMembers()
      setStaff(data)
    } catch (error) {
      console.error('Failed to load staff:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleRoleChange(userId: string, newRole: string) {
    try {
      setUpdating(userId)
      await updateUserRole(userId, newRole as any)
      await loadStaff()
    } catch (error) {
      console.error('Failed to update role:', error)
      alert('Failed to update role')
    } finally {
      setUpdating(null)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-96 overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4">
          <h2 className="text-xl font-bold">Manage User Roles</h2>
        </div>

        <div className="p-6">
          {loading ? (
            <p className="text-gray-500">Loading staff members...</p>
          ) : staff.length === 0 ? (
            <p className="text-gray-500">No staff members found</p>
          ) : (
            <div className="space-y-4">
              {staff.map(member => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div>
                    <p className="font-semibold">{member.name}</p>
                    <p className="text-sm text-gray-500">{member.email}</p>
                  </div>

                  <select
                    value={member.role}
                    onChange={e => handleRoleChange(member.id, e.target.value)}
                    disabled={updating === member.id}
                    className="px-3 py-2 border rounded-md bg-white text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
                  >
                    <option value={ROLES.ADMIN}>Admin</option>
                    <option value={ROLES.STAFF}>Staff</option>
                    <option value={ROLES.VOLUNTEER}>Volunteer</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border hover:bg-gray-50 font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
