'use client'

import { useState } from 'react'
import { RoleManagementModal } from '@/components/role-management-modal'
import { RoleGuard } from '@/components/role-guard'
import type { Role } from '@/lib/roles'

export function SettingsPage({ userRole }: { userRole: Role }) {
  const [showRoleModal, setShowRoleModal] = useState(false)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="grid gap-6">
        {/* General Settings */}
        <div className="border rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">General Settings</h2>
          <div className="space-y-4 text-gray-600">
            <p>Church name, contact information, and basic configuration options will appear here.</p>
          </div>
        </div>

        {/* Role Management (Admin Only) */}
        <RoleGuard role={userRole} requiredPermission="manage_roles">
          <div className="border rounded-lg p-6 border-blue-200 bg-blue-50">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-bold">User Roles & Permissions</h2>
                <p className="text-sm text-gray-600 mt-1">Manage staff member roles and permissions</p>
              </div>
              <button
                onClick={() => setShowRoleModal(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Manage Roles
              </button>
            </div>

            <div className="bg-white rounded p-4 text-sm text-gray-700">
              <p className="font-semibold mb-2">Available Roles:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong>Admin:</strong> Full access to all features</li>
                <li><strong>Staff:</strong> Can manage members and follow-ups</li>
                <li><strong>Volunteer:</strong> Can view members and add follow-ups</li>
              </ul>
            </div>
          </div>

          <RoleManagementModal
            isOpen={showRoleModal}
            onClose={() => setShowRoleModal(false)}
          />
        </RoleGuard>

        {/* Export Settings (Admin Only) */}
        <RoleGuard role={userRole} requiredPermission="export_data">
          <div className="border rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Data & Export</h2>
            <button
              disabled
              className="px-4 py-2 bg-gray-300 text-gray-600 rounded-lg cursor-not-allowed font-medium"
            >
              Export Data (Coming Soon)
            </button>
            <p className="text-sm text-gray-500 mt-2">Export member and church data in various formats</p>
          </div>
        </RoleGuard>

        {/* Account Settings */}
        <div className="border rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Account</h2>
          <button
            disabled
            className="px-4 py-2 bg-gray-300 text-gray-600 rounded-lg cursor-not-allowed font-medium"
          >
            Change Password (Coming Soon)
          </button>
        </div>
      </div>
    </div>
  )
}
