# Role-Based Access Control Architecture

## System Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Login                              │
│  Email + Password → Auth Endpoint → Session Cookie Set         │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
                    ┌────────────────┐
                    │  User Session  │
                    │  (User ID +    │
                    │   Role)        │
                    └────────┬───────┘
                             │
                ┌────────────┼────────────┐
                │            │            │
                ▼            ▼            ▼
            ┌──────┐    ┌──────┐    ┌──────────┐
            │ Admin│    │Staff │    │Volunteer │
            └──┬───┘    └──┬───┘    └────┬─────┘
               │           │             │
    ┌──────────┼───────────┼─────────────┼──────────┐
    │          │           │             │          │
    ▼          ▼           ▼             ▼          ▼
┌────────┐ ┌────────┐ ┌──────────┐ ┌──────────┐ ┌──────┐
│Churches│ │Members │ │FollowUps │ │Analytics │ │Roles │
│(R/W)   │ │(R/W)   │ │(R/W)     │ │(Read)    │ │(Mgmt)│
└────────┘ └────────┘ └──────────┘ └──────────┘ └──────┘
```

## Permission Check Flow

```
Request → Server Action
   │
   ▼
requirePermission('permission')
   │
   ├─► Get Session Cookie
   │   │
   │   └─► Database: SELECT user FROM session
   │
   ├─► Get User Role
   │   │
   │   └─► Check ROLE_PERMISSIONS[role]
   │
   ├─► Has Permission?
   │   │
   │   ├─► YES ─► Execute Action ─► ✅ Success
   │   │
   │   └─► NO ─► Throw Error ─► ❌ Forbidden
```

## Component Rendering Flow

```
Component Render
   │
   ▼
<RoleGuard permission="manage_churches" role={userRole}>
   │
   ├─► hasPermission(role, permission)?
   │
   ├─► YES ─► Render Children ✅
   │
   └─► NO ─► Render Fallback (or null) ❌
```

## Role Hierarchy

```
┌─────────────────────────────────────────┐
│              Admin                      │
│  • Manage Everything                    │
│  • Create/Delete Churches               │
│  • Manage All Members & Follow-ups      │
│  • Assign Roles                         │
│  • Export Data                          │
└──────────────────┬──────────────────────┘
                   │
      ┌────────────┴────────────┐
      │                         │
      ▼                         ▼
┌───────────────┐      ┌──────────────────┐
│    Staff      │      │   Volunteer      │
│ • Manage      │      │ • View Members   │
│   Members     │      │ • Add Follow-ups │
│ • Follow-ups  │      │ • Limited Access │
│ • Analytics   │      │                  │
└───────────────┘      └──────────────────┘
```

## Data Access Control

```
┌──────────────────────────────────────┐
│  Every Database Query                │
├──────────────────────────────────────┤
│                                      │
│  1. Get Current User ID              │
│     └─► From Session                 │
│                                      │
│  2. Check User Role                  │
│     └─► From User Record             │
│                                      │
│  3. Apply Role Permissions           │
│     └─► Filter Query Results         │
│                                      │
│  4. Add User ID Constraint           │
│     └─► WHERE userId = :userId       │
│                                      │
│  5. Return Filtered Data             │
│     └─► Only accessible data         │
│                                      │
└──────────────────────────────────────┘
```

## Permission Assignment

```
Admin User
   │
   ├─► Opens Settings
   │
   ├─► Clicks "Manage Roles"
   │
   ├─► Selects Staff Member
   │
   ├─► Chooses New Role
   │   │
   │   └─► Server Action: updateUserRole()
   │
   ├─► Database Update
   │   │
   │   └─► UPDATE user SET role = 'staff' WHERE id = ?
   │
   └─► UI Refreshes
       │
       └─► Staff Member Now Has New Permissions
```

## Security Layers

```
Layer 1: Session Authentication
  └─► Validates user is logged in
      └─► Checks session cookie

Layer 2: Role-Based Authorization
  └─► Checks user role
      └─► Validates against ROLE_PERMISSIONS

Layer 3: Permission Validation
  └─► Requires specific permission
      └─► Throws error if missing

Layer 4: Data Scoping
  └─► Filters data by userId
      └─► Prevents accessing other users' data

Layer 5: UI Guards
  └─► Client-side permission checks
      └─► Hide unauthorized UI elements
```

## Integration Points

```
┌─────────────────────────────────────────────┐
│           Server Actions                    │
├─────────────────────────────────────────────┤
│                                             │
│  Before: async function doSomething()      │
│  After:  async function doSomething() {    │
│    const user = await requirePermission()  │
│  }                                          │
└──────┬──────────────────────────┬──────────┘
       │                          │
       ▼                          ▼
┌─────────────────┐      ┌────────────────┐
│ React Component │      │ API Routes     │
├─────────────────┤      ├────────────────┤
│                 │      │                │
│ <RoleGuard>     │      │ requirePerm()  │
│   Component     │      │                │
│ </RoleGuard>    │      │                │
└─────────────────┘      └────────────────┘
```

## Role Permissions Matrix

```
┌────────────────────┬───────┬────────┬───────────┐
│ Feature            │ Admin │ Staff  │ Volunteer │
├────────────────────┼───────┼────────┼───────────┤
│ Create Church      │ ✅    │ ❌     │ ❌        │
│ Edit Church        │ ✅    │ ❌     │ ❌        │
│ Delete Church      │ ✅    │ ❌     │ ❌        │
│ View Church        │ ✅    │ ✅*    │ ✅*       │
├────────────────────┼───────┼────────┼───────────┤
│ Add Member         │ ✅    │ ✅     │ ❌        │
│ Edit Member        │ ✅    │ ✅     │ ❌        │
│ Delete Member      │ ✅    │ ✅     │ ❌        │
│ View Member        │ ✅    │ ✅     │ ✅        │
├────────────────────┼───────┼────────┼───────────┤
│ Add Follow-up      │ ✅    │ ✅     │ ✅        │
│ View Follow-ups    │ ✅    │ ✅     │ ✅        │
│ Edit Follow-up     │ ✅    │ ✅     │ ❌        │
├────────────────────┼───────┼────────┼───────────┤
│ View Analytics     │ ✅    │ ✅     │ ❌        │
│ Export Data        │ ✅    │ ❌     │ ❌        │
│ Manage Roles       │ ✅    │ ❌     │ ❌        │
└────────────────────┴───────┴────────┴───────────┘
* = Assigned churches only
```
