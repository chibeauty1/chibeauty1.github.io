'use client'

import { User } from '@/lib/db/schema'

interface DashboardHeaderProps {
  user: User
}

export default function DashboardHeader({ user }: DashboardHeaderProps) {
  const greeting = getGreeting()

  function getGreeting() {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-foreground">
        {greeting}, {user.name || 'User'}
      </h2>
      <p className="text-muted-foreground mt-2">
        Welcome back to your Church CRM dashboard. Manage your churches, members, and follow-ups all in one place.
      </p>
    </div>
  )
}
