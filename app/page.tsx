import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { pool } from '@/lib/db'
import { getDashboardStats, getActivities } from '@/app/actions/crm'
import DashboardHeader from '@/components/dashboard/header'
import StatsGrid from '@/components/dashboard/stats-grid'
import ChurchOverview from '@/components/dashboard/church-overview'
import ActivityFeed from '@/components/dashboard/activity-feed'
import Navigation from '@/components/dashboard/navigation'

export const metadata = {
  title: 'Church CRM Dashboard',
  description: 'Manage churches, members, and follow-ups',
}

export default async function DashboardPage() {
  // Get session from cookie
  const cookieStore = await cookies()
  const sessionId = cookieStore.get('auth.session')?.value

  if (!sessionId) {
    redirect('/sign-in')
  }

  // Verify session and get user
  const sessionResult = await pool.query(
    'SELECT s."userId", u.id, u.name, u.email FROM "session" s JOIN "user" u ON s."userId" = u.id WHERE s.id = $1 AND s."expiresAt" > NOW()',
    [sessionId]
  )

  if (sessionResult.rows.length === 0) {
    redirect('/sign-in')
  }

  const user = sessionResult.rows[0]

  const stats = await getDashboardStats()
  const activities = await getActivities()

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={{ id: user.id, name: user.name, email: user.email }} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardHeader user={{ id: user.id, name: user.name, email: user.email }} />
        
        <div className="mt-8">
          <StatsGrid stats={stats} />
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ChurchOverview churches={stats.churchStats} />
          </div>
          <div className="lg:col-span-1">
            <ActivityFeed activities={activities} />
          </div>
        </div>
      </main>
    </div>
  )
}
