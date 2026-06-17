# Church CRM - Central Admin Setup Guide

## Your Default Admin Account

**Email:** `admin@churchcrm.local`
**Password:** `AdminChurch2024!`
**Role:** Admin

Use these credentials to sign in as the system administrator with full access to the entire CRM.

---

## How to Access the Full CRM System

### Step 1: Sign In as Admin
1. Navigate to `/sign-in` 
2. Enter: `admin@churchcrm.local`
3. Enter password: `AdminChurch2024!`
4. Click "Sign in"
5. You'll see the admin dashboard showing "Good afternoon, System Administrator"

### Step 2: Access the Complete Dashboard
Once signed in, you have access to:
- **Create/Edit/Delete Churches** - Full church management
- **Add/Edit/Delete Members** - Complete member management
- **Track Follow-ups** - All follow-up scheduling
- **View Analytics** - Full system statistics
- **Manage User Roles** - Assign roles to staff members
- **Export Data** - Export church and member data (coming soon)

### Step 3: Manage User Roles (Key Admin Function)
This is where you designate and monitor all user roles:

1. Look for the **Settings** button or menu
2. Click **"Manage User Roles"** or **"Manage Roles"**
3. You'll see a modal or page with:
   - List of all staff members
   - Current role assigned to each person
   - Ability to change roles

4. To change a user's role:
   - Select the person from the list
   - Choose their new role from the dropdown:
     - **Admin** - Full system access
     - **Staff** - Can manage members and follow-ups
     - **Volunteer** - Limited access (view only)
   - Changes apply immediately

---

## User Account Overview

### Account You Created During Sign-up
Your first account (email: the one you used to register) is currently set as **STAFF** role.

### Multiple Accounts
You can have multiple accounts with different roles:
- **This admin account** - For central admin functions
- **Your personal staff account** - For day-to-day operations
- **Other team members** - Can be created through sign-up or manually

### To Create Additional Accounts
1. Have team members sign up at `/sign-up`
2. They'll automatically get the STAFF role
3. As admin, use "Manage User Roles" to upgrade/downgrade their access

---

## Changing Your Password

Coming soon in the Settings page under "Account" section. For now:
1. If you need to reset your password, contact support or delete and recreate your account

---

## Role Permissions Summary

### Admin Role
- ✅ Create/Edit/Delete churches
- ✅ Add/Edit/Delete members
- ✅ Schedule follow-ups
- ✅ View analytics
- ✅ Manage all user roles
- ✅ Export data
- ✅ Access all system features

### Staff Role
- ✅ Create/Edit/Delete churches
- ✅ Add/Edit/Delete members
- ✅ Schedule follow-ups
- ✅ View analytics
- ❌ Cannot manage user roles
- ❌ Cannot export data
- ✅ Can only see assigned churches

### Volunteer Role
- ✅ View members
- ✅ Add follow-up notes
- ❌ Cannot create/edit/delete
- ❌ Cannot view analytics
- ❌ Very limited access

---

## Accessing Different Parts of the CRM

### Main Dashboard
- URL: `/` or `/dashboard`
- Shows stats: Active Churches, Total Members, First-Timers, Pending Follow-ups
- Quick access to church management
- Recent activity feed

### Add/Manage Churches
- Click **"Add Church"** button on dashboard
- Fill in church details: Name, Location, Address, Phone, Email
- Click submit
- Church appears immediately in Church Network section

### Manage Members
- Click **"Manage Members"** on any church card
- Add new members by clicking "Add Member"
- Set member type: Regular or First-Timer
- Schedule follow-ups for each member

### Settings & Role Management
- Click **Settings** (usually top right or in menu)
- Click **"Manage User Roles"**
- Assign roles to team members
- Monitor all team access levels

---

## First Steps as Central Admin

1. **Sign in with admin account**
   - Email: `admin@churchcrm.local`
   - Password: `AdminChurch2024!`

2. **Update your password** (when feature launches)

3. **Create your first church**
   - Click "Add Church" on dashboard
   - Enter church name and location
   - Submit

4. **Add team members**
   - Have them sign up at `/sign-up`
   - They get STAFF role automatically
   - Use "Manage User Roles" to adjust permissions

5. **Manage user roles**
   - Settings → "Manage User Roles"
   - Promote/demote team members as needed
   - Monitor who has admin access

---

## Switching Between Accounts

You can use multiple accounts:

1. Sign out (click Sign Out button)
2. Sign in with a different email
3. Each account has its own dashboard and data

### Note:
- Admin account (admin@churchcrm.local) sees **all data** across the system
- Staff accounts only see **their assigned churches**
- Volunteer accounts have **read-only access**

---

## Important Notes

- **Security:** Change the default admin password once the feature is available
- **Backup:** Have multiple admins so the system isn't dependent on one account
- **Data Isolation:** Each staff member only sees data for their assigned churches (except admins see everything)
- **Audit Trail:** All role changes are logged in the Recent Activity feed

---

## Troubleshooting

### "I can't see the Manage Roles button"
- Make sure you're signed in as an ADMIN account
- Check that your role is set to "admin" in the database
- Clear browser cache and refresh

### "Changes to user roles aren't appearing"
- Refresh the page or clear browser cache
- The user may need to sign out and sign back in

### "I can't access certain features"
- Check your current role (should be ADMIN for full access)
- Use "Manage User Roles" to ensure you have the right permissions

---

## Next Steps

1. ✅ Sign in with: `admin@churchcrm.local` / `AdminChurch2024!`
2. ✅ Create your first church
3. ✅ Add team members by having them sign up
4. ✅ Use "Manage User Roles" to assign appropriate access levels
5. ✅ Monitor activity and manage day-to-day operations

You now have full control of the entire Church CRM system!
