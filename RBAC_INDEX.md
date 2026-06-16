# Role-Based Access Control (RBAC) Documentation Index

## 📚 Documentation Files

### Quick Start
1. **[RBAC_COMPLETE_SUMMARY.md](RBAC_COMPLETE_SUMMARY.md)** ⭐ **START HERE**
   - Overview of the system
   - What you can do now
   - Quick start instructions

2. **[RBAC_QUICK_REFERENCE.md](RBAC_QUICK_REFERENCE.md)**
   - Fast lookup for common tasks
   - Code snippets
   - Permission matrix

### Learning & Understanding
3. **[RBAC_GUIDE.md](RBAC_GUIDE.md)**
   - Comprehensive guide
   - Detailed examples
   - Best practices

4. **[RBAC_ARCHITECTURE.md](RBAC_ARCHITECTURE.md)**
   - System diagrams
   - How it works internally
   - Security layers

### Implementation
5. **[RBAC_IMPLEMENTATION.md](RBAC_IMPLEMENTATION.md)**
   - What was built
   - Files created/modified
   - Next steps

### Examples
6. **[RBAC_EXAMPLES.md](RBAC_EXAMPLES.md)**
   - 10 real-world code examples
   - Common scenarios
   - Copy-paste ready code

---

## 🎯 Choose Your Path

### "I just want to use it"
→ Read **RBAC_COMPLETE_SUMMARY.md** → Done!

### "I need to assign roles to people"
→ See "Assign a Role to Someone" in RBAC_COMPLETE_SUMMARY.md

### "I want to add a new permission"
→ See "Add New Permission" in RBAC_GUIDE.md

### "Show me code examples"
→ Read **RBAC_EXAMPLES.md** (10 real examples)

### "Explain how it works"
→ Read **RBAC_ARCHITECTURE.md** (diagrams included)

### "I need a quick lookup"
→ Use **RBAC_QUICK_REFERENCE.md**

### "Tell me everything"
→ Read **RBAC_GUIDE.md** (complete reference)

---

## 💡 Common Tasks

### Assign a Role
1. Sign in as admin
2. Settings → "Manage User Roles"
3. Select person → Choose role
4. Done!
[More details →](RBAC_COMPLETE_SUMMARY.md)

### Protect a Server Action
```typescript
export async function deleteChurch(id: number) {
  const user = await requirePermission('manage_churches')
}
```
[More details →](RBAC_GUIDE.md)

### Hide UI from Unauthorized Users
```tsx
<RoleGuard role={userRole} requiredPermission="manage_churches">
  <DeleteButton />
</RoleGuard>
```
[More details →](RBAC_GUIDE.md)

### Add New Role
1. Edit `lib/roles.ts`
2. Add to ROLES constant
3. Define permissions
4. Done!
[More details →](RBAC_GUIDE.md)

### Add New Permission
1. Add permission string to `ROLE_PERMISSIONS`
2. Use `requirePermission()` in server action
3. Add `<RoleGuard>` in UI
[More details →](RBAC_GUIDE.md)

---

## 🔑 Key Concepts

### Three Roles
- **Admin** - Full system access
- **Staff** - Day-to-day operations
- **Volunteer** - Limited assistance

### Two-Layer Security
- **Server-side** - Enforced on every request (required)
- **Client-side** - UI elements hide for UX (optional)

### Permissions vs Roles
- **Role** - What job someone has (admin, staff, volunteer)
- **Permission** - What they can do (manage_churches, add_members)

### Three Ways to Check
```typescript
// 1. Require permission - throws error if missing
const user = await requirePermission('manage_churches')

// 2. Check permission - manual control
if (hasPermission(role, 'manage_churches')) { }

// 3. React component - hide UI
<RoleGuard permission="manage_churches">
```

---

## 🛡️ Security

The system includes:
- ✅ Server-side validation (always enforced)
- ✅ Session-based authentication
- ✅ Role-based authorization
- ✅ Permission checking
- ✅ Data scoping by user
- ✅ Audit logging
- ✅ Last admin protection

---

## 📂 System Files

### Core Files
- `lib/roles.ts` - Role definitions
- `lib/auth-utils.ts` - Permission utilities
- `app/actions/roles.ts` - Role management

### UI Components
- `components/role-guard.tsx` - Permission components
- `components/role-management-modal.tsx` - Role assignment UI

### Updated Files
- `app/actions/crm.ts` - Added role checks

---

## 🚀 What's Available

### Roles
```
Admin     → Full access
Staff     → Daily operations
Volunteer → Limited access
```

### Permissions
```
manage_churches    view_analytics        view_assigned_churches
manage_members     manage_roles          manage_staff
manage_follow_ups  view_all_churches     export_data
add_follow_ups     view_members          view_detailed_analytics
```

### Utilities
```
getCurrentUser()            - Get current user session
requireAuth()              - Require authenticated user
requirePermission()        - Require specific permission
requireAnyPermission()     - Require one of many permissions
requireAllPermissions()    - Require all permissions
hasPermission()            - Check if user has permission
```

### Components
```
<RoleGuard />              - Show/hide based on permission
<RoleGate />               - Show/hide based on role
```

---

## ❓ FAQ

**Q: How do I assign roles?**
A: Settings → "Manage User Roles" → Select person → Choose role

**Q: Where are the roles stored?**
A: In the `user` table in PostgreSQL, column `role`

**Q: Can I add custom roles?**
A: Yes! Edit `lib/roles.ts` and add your role

**Q: What if someone tries to access something they shouldn't?**
A: System throws error "Forbidden: Required permission..."

**Q: Is there a UI for managing roles?**
A: Yes! Settings → "Manage User Roles" (admin only)

**Q: Can volunteers see admin settings?**
A: No, the UI is hidden with `<RoleGuard>`

**Q: What happens if I remove all admins?**
A: System prevents it - at least one admin must exist

---

## 🔗 Quick Links

| Need | Link |
|------|------|
| Just want to use it | [RBAC_COMPLETE_SUMMARY.md](RBAC_COMPLETE_SUMMARY.md) |
| Code examples | [RBAC_EXAMPLES.md](RBAC_EXAMPLES.md) |
| Complete guide | [RBAC_GUIDE.md](RBAC_GUIDE.md) |
| How it works | [RBAC_ARCHITECTURE.md](RBAC_ARCHITECTURE.md) |
| Quick lookup | [RBAC_QUICK_REFERENCE.md](RBAC_QUICK_REFERENCE.md) |
| What was built | [RBAC_IMPLEMENTATION.md](RBAC_IMPLEMENTATION.md) |

---

## ✅ Getting Started Checklist

- [ ] Read RBAC_COMPLETE_SUMMARY.md (5 min)
- [ ] Sign in as admin
- [ ] Go to Settings → Manage User Roles
- [ ] Assign roles to team members
- [ ] Test with different accounts
- [ ] Read RBAC_GUIDE.md for advanced usage
- [ ] Add custom roles if needed
- [ ] Review RBAC_EXAMPLES.md for code patterns

---

## 📞 Support

For help with:
- **Setup** - See RBAC_COMPLETE_SUMMARY.md
- **Code** - See RBAC_EXAMPLES.md
- **Concepts** - See RBAC_GUIDE.md or RBAC_ARCHITECTURE.md
- **Quick lookup** - See RBAC_QUICK_REFERENCE.md

---

## 🎉 You're Ready!

The role-based access control system is fully implemented and ready to use. Start by assigning roles to your team members and they'll immediately have appropriate access to the system.

Happy organizing! 🚀
