'use client'

import { Users, UserPlus, Zap, CheckCircle } from 'lucide-react'

interface StatsGridProps {
  stats: {
    totalChurches: number
    totalMembers: number
    firstTimers: number
    pendingFollowUps: number
  }
}

export default function StatsGrid({ stats }: StatsGridProps) {
  const statCards = [
    {
      label: 'Active Churches',
      value: stats.totalChurches,
      icon: Zap,
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      label: 'Total Members',
      value: stats.totalMembers,
      icon: Users,
      color: 'bg-green-500/10 text-green-600',
    },
    {
      label: 'First-Timers',
      value: stats.firstTimers,
      icon: UserPlus,
      color: 'bg-orange-500/10 text-orange-600',
    },
    {
      label: 'Pending Follow-ups',
      value: stats.pendingFollowUps,
      icon: CheckCircle,
      color: 'bg-purple-500/10 text-purple-600',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((card) => {
        const Icon = card.icon
        return (
          <div
            key={card.label}
            className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {card.label}
                </p>
                <p className="text-3xl font-bold text-foreground mt-2">
                  {card.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${card.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
