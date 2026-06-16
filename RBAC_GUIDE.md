# Role-Based Access Control (RBAC) System

The Church CRM includes a comprehensive role-based authorization system to control what different users can do in the application.

## Available Roles

### 1. **Admin** (`admin`)
Full access to all features and administrative functions.

**Permissions:**
- `manage_churches` - Create, edit, delete churches
- `manage_members` - Add, edit, delete members
- `manage_follow_ups` - Manage all follow-ups
- `view_analytics` - View dashboard analytics
- `manage_staff` - Manage other staff members
- `manage_roles` - Assign roles to users
- `view_all_churches` - View churches from any user
- `export_data` - Export data reports

### 2. **Staff** (`staff`)
Can manage daily operations and client-facing activities.

**Permissions:**
- `manage_members` - Add, edit, delete members
- `manage_follow_ups` - Schedule and track follow-ups
- `view_analytics` - View dashboard analytics
- `view_assigned_churches` - View only their assigned churches

### 3. **Volunteer** (`volunteer`)
Limited access for volunteers to assist with member tracking.

**Permissions:**
- `view_members` - View member information
- `add_follow_ups` - Add follow-up notes
- `view_assigned_churches` - View only assigned churches

## How to Set User Roles

### For Admins: Assign Roles in UI

1. Click the **Settings** button in the top navigation
2. Select **"Manage User Roles"**
3. Select a staff member
4. Choose their role from the dropdown
5. The role is updated immediately

### Programmatically: Server Action

```typescript
import { updateUserRole } from '@/app/actions/roles'

await updateUserRole('user_123', 'admin')
```

## Using Roles in Server Actions

All server actions are protected with permission checks:

```typescript
// This requires 'manage_churches' permission
export async function createChurch(data: ChurchData) {
  const user = await requirePermission('manage_churches')
  // User has permission, proceed with action
}

// Check multiple permissions (user needs at least one)
export async function someAction() {
  const user = await requireAnyPermission(['manage_members', 'manage_churches'])
}

// Require all permissions
export async function adminAction() {
  const user = await requireAllPermissions(['manage_roles', 'manage_staff'])
}
```

## Using Roles in React Components

### Method 1: RoleGuard Component
Shows UI elements only to users with specific permissions:

```tsx
import { RoleGuard } from '@/components/role-guard'

export function Dashboard({ userRole }) {
  return (
    <div>
      {/* This button only shows to users with manage_churches permission */}
      <RoleGuard role={userRole} requiredPermission="manage_churches">
        <button>Add Church</button>
      </RoleGuard>

      {/* Show fallback message if user lacks permission */}
      <RoleGuard
        role={userRole}
        requiredPermission="manage_roles"
        fallback={<p>You don't have permission to manage roles</p>}
      >
        <button>Manage Staff Roles</button>
      </RoleGuard>
    </div>
  )
}
```

### Method 2: RoleGate Component
Shows UI elements only to specific roles:

```tsx
import { RoleGate } from '@/components/role-guard'

export function AdminPanel({ userRole }) {
  return (
    <RoleGate role={userRole} allowedRoles={['admin']}>
      <AdminSettings />
    </RoleGate>
  )
}
```

### Method 3: Check Permissions in Code
Use permission checking functions directly:

```tsx
import { hasPermission, hasAnyPermission } from '@/lib/roles'

export function ActionMenu({ userRole }) {
  const canDelete = hasPermission(userRole, 'manage_churches')
  
  return (
    <button disabled={!canDelete}>
      Delete Church
    </button>
  )
}
```

## Security Best Practices

1. **Always validate on server** - Never rely on client-side role checks for security
2. **Use requirePermission()** - All server actions should use `requirePermission()` to validate
3. **Don't expose sensitive data** - Filter data based on role before sending to client
4. **Prevent removing last admin** - The system prevents removing the last admin role
5. **Audit role changes** - All role changes are logged in activities

## Permission Management

To add new permissions:

1. Update the `ROLE_PERMISSIONS` object in `/lib/roles.ts`
2. Add the permission string to the roles that should have it
3. Update server actions to check for the permission
4. Hide/show UI elements based on the permission

Example: Adding a new `export_data` permission

```typescript
// In lib/roles.ts
export const ROLE_PERMISSIONS: Record<Role, string[]> = {
  [ROLES.ADMIN]: [
    // ... existing permissions
    'export_data', // New permission
  ],
  [ROLES.STAFF]: [
    // Staff doesn't have this permission
  ],
}

// In server action
export async function exportMembers() {
  const user = await requirePermission('export_data')
  // Proceed with export
}

// In component
<RoleGuard role={userRole} requiredPermission="export_data">
  <button>Export Data</button>
</RoleGuard>
```

## Checking Current User Role

Get the current user's role in server components:

```typescript
import { getCurrentUser } from '@/lib/auth-utils'

export async function MyComponent() {
  const user = await getCurrentUser()
  
  if (user?.role === 'admin') {
    // Show admin content
  }
}
```

## Error Handling

When a user tries to perform an action without permission:

```typescript
try {
  await createChurch(data)
} catch (error) {
  if (error.message.includes('Forbidden')) {
    // User doesn't have permission
    console.error('Permission denied')
  }
}
```

## Custom Roles

To add new roles:

1. Add the role to the `ROLES` constant in `/lib/roles.ts`
2. Define permissions in `ROLE_PERMISSIONS`
3. Add description in `ROLE_DESCRIPTIONS`
4. Update the database: Add new role as enum constraint (optional)
5. Update UI selects to include the new role

Example: Adding a "Pastor" role

```typescript
export const ROLES = {
  ADMIN: 'admin',
  PASTOR: 'pastor',
  STAFF: 'staff',
  VOLUNTEER: 'volunteer',
} as const

export const ROLE_PERMISSIONS: Record<Role, string[]> = {
  [ROLES.PASTOR]: [
    'manage_churches',
    'manage_members',
    'manage_follow_ups',
    'view_analytics',
  ],
  // ... rest of roles
}
```
