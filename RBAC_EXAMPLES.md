# RBAC Real-World Examples

## Example 1: Creating a Protected Church Management Page

### Scenario
You want to create a page that only admins can access for managing churches. Staff should see a "No Access" message.

### Step 1: Create the Page
```typescript
// app/admin/churches/page.tsx
import { getCurrentUser } from '@/lib/auth-utils'
import { RoleGate } from '@/components/role-guard'
import { ChurchManagementPanel } from '@/components/admin/church-management'

export default async function AdminChurchesPage() {
  const user = await getCurrentUser()
  
  if (!user) return <div>Not logged in</div>

  return (
    <RoleGate role={user.role} allowedRoles={['admin']}>
      <ChurchManagementPanel user={user} />
    </RoleGate>
  )
}
```

### Result
- Admins see the full church management interface
- Staff see nothing (page appears empty)
- Volunteers are prevented from accessing the page

---

## Example 2: Show/Hide Buttons Based on Permission

### Scenario
You have a member detail page that shows different buttons for different roles.

### Implementation
```tsx
'use client'

import { RoleGuard } from '@/components/role-guard'
import type { Role } from '@/lib/roles'

export function MemberActions({ memberId, userRole }: { memberId: number; userRole: Role }) {
  return (
    <div className="flex gap-2">
      {/* View button - everyone can see */}
      <button className="px-4 py-2 bg-blue-600 text-white rounded">
        View Details
      </button>

      {/* Edit button - staff and admin only */}
      <RoleGuard role={userRole} requiredPermission="manage_members">
        <button className="px-4 py-2 bg-green-600 text-white rounded">
          Edit Member
        </button>
      </RoleGuard>

      {/* Delete button - admin only */}
      <RoleGuard role={userRole} requiredPermission="manage_members">
        <button className="px-4 py-2 bg-red-600 text-white rounded">
          Delete Member
        </button>
      </RoleGuard>

      {/* Volunteer-specific action */}
      <RoleGuard role={userRole} requiredPermission="add_follow_ups">
        <button className="px-4 py-2 bg-purple-600 text-white rounded">
          Schedule Follow-up
        </button>
      </RoleGuard>
    </div>
  )
}
```

### Result
```
Admin sees:        View Details | Edit Member | Delete Member | Schedule Follow-up
Staff sees:        View Details | Edit Member | Delete Member | Schedule Follow-up
Volunteer sees:    View Details |                               | Schedule Follow-up
```

---

## Example 3: API Route Protected by Role

### Scenario
You have an API endpoint for exporting member data that only admins should access.

### Implementation
```typescript
// app/api/export/members/route.ts
import { requirePermission } from '@/lib/auth-utils'
import { db } from '@/lib/db'
import { members } from '@/lib/db/schema'

export async function GET(req: Request) {
  try {
    // This throws if user doesn't have 'export_data' permission
    const user = await requirePermission('export_data')

    // Proceed with export
    const allMembers = await db.select().from(members)
    
    // Convert to CSV
    const csv = convertToCSV(allMembers)
    
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="members.csv"',
      },
    })
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : 'Forbidden' },
      { status: 403 }
    )
  }
}

function convertToCSV(data: any[]) {
  // CSV conversion logic here
  return ''
}
```

### Usage
```typescript
// Client-side
const response = await fetch('/api/export/members')
if (response.ok) {
  const csv = await response.text()
  // Download file
} else {
  console.error('Permission denied')
}
```

---

## Example 4: Adding a New Custom Permission

### Scenario
You want to add a permission for viewing detailed analytics. Only admins and select staff members should have it.

### Step 1: Add Permission to Role Definition
```typescript
// lib/roles.ts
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
    'view_detailed_analytics', // NEW!
  ],
  [ROLES.STAFF]: [
    'manage_members',
    'manage_follow_ups',
    'view_analytics',
    'view_assigned_churches',
    'view_detailed_analytics', // NEW! Optional for some staff
  ],
  [ROLES.VOLUNTEER]: [
    'view_members',
    'add_follow_ups',
    'view_assigned_churches',
  ],
}
```

### Step 2: Protect Server Action
```typescript
// app/actions/analytics.ts
export async function getDetailedAnalytics() {
  const user = await requirePermission('view_detailed_analytics')
  // Fetch and return detailed data
}
```

### Step 3: Show UI Conditionally
```tsx
<RoleGuard role={userRole} requiredPermission="view_detailed_analytics">
  <DetailedAnalyticsDashboard />
</RoleGuard>
```

---

## Example 5: Checking Multiple Permissions

### Scenario
A complex action that requires multiple permissions (e.g., viewing all churches AND exporting data).

### Implementation
```typescript
export async function generateAllChurchesReport() {
  // Method 1: Require all permissions
  const user = await requireAllPermissions(['view_all_churches', 'export_data'])
  
  // Method 2: Require any permission
  const user = await requireAnyPermission(['manage_churches', 'view_all_churches'])
  
  // Method 3: Manual checks
  const user = await getCurrentUser()
  if (!user) throw new Error('Unauthorized')
  
  const canViewAll = hasPermission(user.role, 'view_all_churches')
  const canExport = hasPermission(user.role, 'export_data')
  
  if (!canViewAll || !canExport) {
    throw new Error('Insufficient permissions')
  }
}
```

---

## Example 6: Admin Dashboard Settings

### Scenario
Settings page that shows different options based on admin status.

### Implementation
```tsx
// components/settings-page.tsx
export function SettingsPage({ userRole }: { userRole: Role }) {
  return (
    <div className="space-y-6">
      {/* Everyone sees this */}
      <section>
        <h2>Account Settings</h2>
        <button>Change Password</button>
      </section>

      {/* Admin-only section */}
      <RoleGuard role={userRole} requiredPermission="manage_roles">
        <section className="border-2 border-blue-500 p-4 rounded">
          <h2 className="text-xl font-bold">Admin Controls</h2>
          <button onClick={() => setShowRoleModal(true)}>
            Manage User Roles
          </button>
          <button>Manage Church Settings</button>
          <button>View Audit Log</button>
        </section>
      </RoleGuard>

      {/* Staff-specific options */}
      <RoleGuard role={userRole} requiredPermission="manage_members">
        <section>
          <h2>Staff Tools</h2>
          <button>Import Members</button>
        </section>
      </RoleGuard>
    </div>
  )
}
```

---

## Example 7: Error Handling

### Scenario
Handling permission errors gracefully when users try unauthorized actions.

### Implementation
```tsx
'use client'

import { useState } from 'react'
import { deleteMember } from '@/app/actions/crm'

export function MemberDeleteButton({ memberId }: { memberId: number }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleDelete() {
    try {
      setLoading(true)
      setError(null)
      
      await deleteMember(memberId)
      
      // Success - refresh or redirect
      window.location.reload()
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      
      if (message.includes('Forbidden')) {
        setError('You do not have permission to delete members')
      } else if (message.includes('Unauthorized')) {
        setError('Please log in again')
      } else {
        setError(message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <button onClick={handleDelete} disabled={loading}>
        {loading ? 'Deleting...' : 'Delete'}
      </button>
      
      {error && (
        <div className="mt-2 p-3 bg-red-100 text-red-800 rounded">
          {error}
        </div>
      )}
    </>
  )
}
```

---

## Example 8: Dynamic Role Assignment Workflow

### Scenario
New staff member joins and you need to set up their access.

### Workflow
1. Admin creates new user account via signup/invite
2. User defaults to "volunteer" role
3. Admin goes to Settings → Manage User Roles
4. Selects new user and changes role to "staff"
5. New staff member can now manage members
6. Later, if promoted to team lead, change role to "admin"

### No Code Changes Needed
The system handles this automatically - permissions are checked on every request.

---

## Example 9: Adding a Feature Only for Admins

### Scenario
You want to add a "Generate Weekly Report" feature available only to admins.

### Steps

1. Add permission to `lib/roles.ts`:
```typescript
[ROLES.ADMIN]: [
  // ... existing
  'generate_reports',
]
```

2. Create server action:
```typescript
// app/actions/reports.ts
export async function generateWeeklyReport() {
  const user = await requirePermission('generate_reports')
  // Generate report logic
}
```

3. Add button to UI:
```tsx
<RoleGuard role={userRole} requiredPermission="generate_reports">
  <button onClick={handleGenerateReport}>
    Generate Weekly Report
  </button>
</RoleGuard>
```

That's it! The feature is now admin-only.

---

## Example 10: Testing Different Roles

### Scenario
You want to test the application with different user roles.

### Testing Procedure

1. **Test as Admin**
   - Create account
   - Sign in
   - Should see "Manage User Roles" in settings
   - Should be able to delete churches

2. **Test as Staff**
   - Create second account
   - Sign in with admin to assign staff role
   - Sign in with staff account
   - Should NOT see "Manage User Roles"
   - Should NOT see "Delete Church" button
   - Should see "Add Member" button

3. **Test as Volunteer**
   - Create third account
   - Assign volunteer role
   - Sign in as volunteer
   - Should only see view/read options
   - No edit/delete buttons

---

## Summary

These examples show how to:
- ✅ Protect pages by role
- ✅ Show/hide UI elements
- ✅ Protect API endpoints
- ✅ Add new permissions
- ✅ Check multiple permissions
- ✅ Handle permission errors
- ✅ Build admin interfaces
- ✅ Test different roles

The RBAC system makes all of this simple and secure!
