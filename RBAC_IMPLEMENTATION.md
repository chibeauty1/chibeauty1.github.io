# Role-Based Access Control Implementation Summary

## What's Been Built

A complete role-based authorization system for the Church CRM that allows you to:
- Assign different roles to team members
- Control what features each role can access
- Protect server actions with permission checks
- Show/hide UI elements based on user role
- Manage roles through an admin interface

## Files Created

### Core RBAC System
1. **`/lib/roles.ts`** - Role definitions, permissions mapping, and permission checking functions
2. **`/lib/auth-utils.ts`** - Session utilities and permission requirement functions
3. **`/app/actions/roles.ts`** - Server actions for role management (get staff, update roles)

### UI Components
4. **`/components/role-guard.tsx`** - Components for conditionally showing UI based on permissions
5. **`/components/role-management-modal.tsx`** - Modal for admins to assign roles
6. **`/components/settings-page.tsx`** - Settings page with role management section

### Documentation
7. **`RBAC_GUIDE.md`** - Comprehensive guide with examples
8. **`RBAC_QUICK_REFERENCE.md`** - Quick reference for common tasks

### Updated Files
9. **`/app/actions/crm.ts`** - Updated to use role-based permissions on all actions

## Three Available Roles

### Admin
- Full system access
- Can create/delete churches
- Can manage all members and follow-ups
- Can assign roles to other users
- Can export data

### Staff
- Can manage members in assigned churches
- Can schedule and track follow-ups
- Can view analytics
- Cannot manage roles or create churches

### Volunteer
- Can view members
- Can add follow-up notes
- Limited read-only access

## How to Use

### 1. Set User Roles (Admin Only)
- Sign in as an admin user
- Go to Settings → User Roles & Permissions
- Click "Manage Roles"
- Select a staff member and assign a role
- Changes take effect immediately

### 2. Protect Server Actions
```typescript
import { requirePermission } from '@/lib/auth-utils'

export async function deleteChurch(id: number) {
  const user = await requirePermission('manage_churches')
  // Only users with 'manage_churches' permission can reach here
}
```

### 3. Control UI Elements
```tsx
import { RoleGuard } from '@/components/role-guard'

<RoleGuard role={userRole} requiredPermission="manage_churches">
  <button>Add Church</button>
</RoleGuard>
```

### 4. Check Permissions in Code
```typescript
import { hasPermission } from '@/lib/roles'

const canDelete = hasPermission(userRole, 'manage_churches')
if (canDelete) { /* show delete button */ }
```

## Permission Reference

| Permission | Admin | Staff | Volunteer |
|------------|:-----:|:-----:|:---------:|
| manage_churches | ✅ | ❌ | ❌ |
| manage_members | ✅ | ✅ | ❌ |
| manage_follow_ups | ✅ | ✅ | ✅ |
| view_analytics | ✅ | ✅ | ❌ |
| manage_roles | ✅ | ❌ | ❌ |
| view_all_churches | ✅ | ❌ | ❌ |
| export_data | ✅ | ❌ | ❌ |

## Security Features

- ✅ Server-side permission validation (always enforced)
- ✅ Client-side UI guards (for better UX)
- ✅ Session-based authentication
- ✅ Prevents removing the last admin
- ✅ User ID scoping for data access
- ✅ Audit trail via activities table

## Adding New Roles

1. Add to `ROLES` constant in `/lib/roles.ts`
2. Define permissions in `ROLE_PERMISSIONS`
3. Add description in `ROLE_DESCRIPTIONS`
4. Update role select dropdowns
5. The system automatically supports the new role

Example:
```typescript
export const ROLES = {
  ADMIN: 'admin',
  PASTOR: 'pastor',        // New role
  STAFF: 'staff',
  VOLUNTEER: 'volunteer',
}

export const ROLE_PERMISSIONS = {
  [ROLES.PASTOR]: [
    'manage_churches',
    'manage_members',
    'view_analytics',
  ],
  // ...
}
```

## Adding New Permissions

1. Add to a role in `ROLE_PERMISSIONS` in `/lib/roles.ts`
2. Use `await requirePermission('your_permission')` in server action
3. Wrap UI with `<RoleGuard permission="your_permission">`

## Testing Roles

### Test as Admin
- Create/edit/delete churches
- Access Settings → Manage Roles
- Should see "Manage Roles" button

### Test as Staff
- Can add members
- Cannot add churches
- "Add Church" button should be hidden

### Test as Volunteer
- Can view members
- Cannot manage follow-ups
- Limited UI access

## Database Schema

The `user` table includes:
```sql
CREATE TABLE "user" (
  id TEXT PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'staff',  -- 'admin', 'staff', or 'volunteer'
  -- ... other fields
)
```

## Next Steps

1. **Assign roles to your team members** via Settings → Manage Roles
2. **Test permissions** by signing in with different roles
3. **Add new roles** as needed for your organization
4. **Create role-specific workflows** using the RoleGuard component

## Troubleshooting

**Permission denied error**
- Check user's assigned role in Settings
- Verify session hasn't expired
- Ensure server action uses `requirePermission()`

**UI element still visible**
- Check `<RoleGuard>` is wrapping the element
- Verify the permission string is correct
- Ensure user role is loaded correctly

**Last admin can't be demoted**
- This is intentional - system prevents removing the last admin
- Create another admin user first if needed
