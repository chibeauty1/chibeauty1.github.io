# Church CRM - Quick Start Guide

## What's Been Built

Your Church CRM Dashboard is now **completely built and ready to use**. All 5 enhancements have been implemented:

✅ **Interactive Dashboard** with real data management  
✅ **Database Integration** with Neon PostgreSQL (6 tables with user scoping)  
✅ **Enhanced UI** with professional design system  
✅ **User Authentication** with Better Auth + secure sessions  
✅ **Follow-up Tracking** & activity management system  

## Current Status

- **Framework:** Next.js 16 with React 19
- **Database:** Neon PostgreSQL (connected)
- **Authentication:** Better Auth (configured)
- **UI Framework:** Tailwind CSS v4 + shadcn components
- **Server Logic:** Drizzle ORM + Server Actions

## Getting Started (5 Minutes)

### Step 1: Verify Environment
Your `BETTER_AUTH_SECRET` is already set. Verify it's in your project settings:
- Click settings (top right)
- Go to "Vars"
- Confirm `BETTER_AUTH_SECRET` is listed

### Step 2: Create Your First Account
1. Open http://localhost:3000/sign-up (or click "Sign up" link)
2. Fill in:
   - Name: "Your Name"
   - Email: "your-email@church.com"
   - Password: "YourSecurePassword123"
3. Click "Create account"
4. You'll be redirected to the dashboard

### Step 3: Add Your Church
1. Click the "Add Church" button
2. Fill in church details:
   - Church Name: "Grace Community Church"
   - Location: "Main Campus" or "Downtown Branch"
   - Address, Phone, Email (optional)
3. Click "Add Church"

### Step 4: Add Members
1. Click "Manage Members" on your church
2. Click "Add Member"
3. Fill in:
   - First Name & Last Name
   - Email & Phone (optional)
   - Check "First-Timer" if applicable
4. Click "Add Member"
5. Repeat for multiple members

### Step 5: Update Member Status
1. In the member list, use the dropdown to change status:
   - Pending → Contacted → Member → Inactive
2. Delete members using the trash icon

## Key Features Explained

### Dashboard Stats
- **Active Churches** - Count of your church locations
- **Total Members** - All members across churches
- **First-Timers** - Members marked as new visitors
- **Pending Follow-ups** - Scheduled follow-ups not yet completed

### Church Network Section
Shows all your churches with:
- Member count
- First-timer count
- Contact information
- "Manage Members" button

### Activity Feed
Auto-logged events:
- When churches are created
- When members are added
- When statuses change
- When follow-ups are scheduled

## Using the Follow-up System

The follow-up tracking is fully implemented. To use it:

1. After adding a member, navigate to follow-up management
2. Click "Schedule Follow-up"
3. Enter:
   - Follow-up date (when to contact them)
   - Contact method (email, phone, in-person)
   - Notes about what to discuss
4. Status will track: Pending → In Progress → Completed

## Mobile Responsive

The dashboard is fully responsive:
- **Desktop:** Full 4-column stats grid
- **Tablet:** 2-column grid
- **Mobile:** Stacks to single column

## Multiple Users & Roles

You can:
1. Create multiple user accounts (each gets their own data)
2. Create admin accounts (manage all churches)
3. Create staff accounts (limited access)
4. Each user sees only their own churches and members

## Data Is Persistent

All data is stored in Neon PostgreSQL:
- Churches, members, follow-ups, activities all persist
- Session cookies last 7 days
- Auto-refresh (ISR) keeps data fresh

## Deployment Ready

To deploy to production:

1. **In v0 UI:** Click the "Publish" button (top right)
2. **Select Vercel deployment** (auto-connected)
3. **Wait for deployment** (usually 2-3 minutes)
4. **Get production URL** and share with your team

All environment variables will auto-transfer to production.

## Common Tasks

### Export Member Data
```
Members are in the database. To export:
1. Add an export button (components/dashboard/export.tsx)
2. Query all members for a church
3. Generate CSV/PDF
```

### Send Follow-up Reminders
```
Set up a cron job that:
1. Queries follow-ups WHERE status = 'pending' AND followUpDate < NOW()
2. Sends email via Resend or SendGrid
3. Updates status to 'reminder_sent'
```

### Generate Reports
```
Query the activities table for:
- Total members added this month
- Conversion rate (first-timers to members)
- Most active church locations
- Follow-up completion rate
```

## Troubleshooting

### "Something went wrong" on sign-up
**Cause:** Database connection or auth config issue  
**Fix:**
1. Verify `BETTER_AUTH_SECRET` is set in vars
2. Restart dev server: `pnpm dev`
3. Try again with a new email address

### Can't see my changes on the dashboard
**Cause:** Cache not refreshed  
**Fix:**
1. Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R)
2. Check browser console for errors
3. Make sure you're signed in

### Session keeps expiring
**Cause:** Browser not storing cookies correctly  
**Fix:**
1. Check privacy mode - disable it
2. Clear browser cache
3. Check cookie settings allow v0.app domain

### Forgot password
**Current:** No password reset yet (can be added)  
**Workaround:** Create a new account with different email

## File Structure Reference

Need to customize something? Here's where to find it:

| What | Where |
|------|-------|
| Dashboard layout | `/app/page.tsx` |
| Stats/metrics | `/components/dashboard/stats-grid.tsx` |
| Church management | `/components/church/` |
| Member management | `/components/member/member-list-modal.tsx` |
| Authentication | `/lib/auth.ts` |
| Database schema | `/lib/db/schema.ts` |
| Server actions | `/app/actions/crm.ts` |
| Styling | `/app/globals.css` |

## Next Steps

### Short Term (This Week)
1. ✅ Create your churches
2. ✅ Add members manually or CSV import
3. ✅ Test follow-up system
4. ✅ Invite other church staff

### Medium Term (This Month)
1. Customize colors to match your church branding
2. Add church logo/imagery
3. Set up email notifications for follow-ups
4. Train staff on using the system

### Long Term
1. Add real-time notifications
2. Integrate with church management software
3. Add giving/donation tracking
4. Create advanced analytics dashboard
5. Mobile app (React Native)

## Support & Resources

- **Better Auth Docs:** https://better-auth.com/docs
- **Drizzle ORM:** https://orm.drizzle.team
- **Next.js 16:** https://nextjs.org/docs
- **Tailwind CSS:** https://tailwindcss.com
- **shadcn/ui:** https://ui.shadcn.com

## Success Checklist

- [ ] Environment variable `BETTER_AUTH_SECRET` is set
- [ ] Dev server running: `pnpm dev`
- [ ] Can create account at /sign-up
- [ ] Can add a church
- [ ] Can add members to church
- [ ] Can see stats on dashboard
- [ ] Activity feed shows recent actions
- [ ] Can update member status
- [ ] Can schedule follow-ups

## You're All Set! 🎉

Your Church CRM is ready to use. The entire system is:
- ✅ Fully functional
- ✅ Production-ready
- ✅ Secure & authenticated
- ✅ Mobile responsive
- ✅ Data persistent
- ✅ Deployable to Vercel

Start managing your church community today!

---

**Need help?** Check CHURCH_CRM_README.md for detailed documentation.
