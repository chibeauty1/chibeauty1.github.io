# Quick Reference: Role-Based Access Control

## Available Roles & Permissions Matrix

| Feature | Admin | Staff | Volunteer |
|---------|:-----:|:-----:|:---------:|
| Create/Edit Churches | ✅ | ❌ | ❌ |
| Delete Churches | ✅ | ❌ | ❌ |
| Manage Members | ✅ | ✅ | ❌ |
| View Members | ✅ | ✅ | ✅ |
| Add Follow-ups | ✅ | ✅ | ✅ |
| View Analytics | ✅ | ✅ | ❌ |
| Manage Staff Roles | ✅ | ❌ | ❌ |
| View All Churches | ✅ | Assigned | Assigned |

## Quick Code Examples

### Protect a Server Action
```typescript
export async function deleteChurch(id: number) {
  const user = await requirePermission('manage_churches')
  // Only admins can reach here
}
```

### Show/Hide UI Elements
```tsx
<RoleGuard role={userRole} requiredPermission="manage_churches">
  <DeleteButton />
</RoleGuard>
```

### Get Current User
```typescript
const user = await getCurrentUser()
console.log(user?.role) // 'admin', 'staff', or 'volunteer'
```

### Check Multiple Permissions
```typescript
// User needs at least one permission
const user = await requireAnyPermission(['manage_churches', 'manage_staff'])

// User needs all permissions
const user = await requireAllPermissions(['manage_roles', 'manage_staff'])
```

## How to Add Permissions

1. Add permission string to `ROLE_PERMISSIONS` in `/lib/roles.ts`
2. Use `await requirePermission('your_permission')` in server actions
3. Wrap UI with `<RoleGuard>` component to show/hide features

## Common Errors

**"Forbidden: Required permission..."**
- User's role doesn't have the required permission
- Check their assigned role in User Roles settings

**Permission checks fail in production**
- Ensure cookies are being set correctly
- Verify session hasn't expired

## Database Queries

Get all users and their roles:
```sql
SELECT id, name, email, role FROM "user" ORDER BY "createdAt";
```

Update a user's role:
```sql
UPDATE "user" SET role = 'admin' WHERE email = 'user@example.com';
```

Count by role:
```sql
SELECT role, COUNT(*) FROM "user" GROUP BY role;
```
