'use client'

import { Activity } from '@/lib/db/schema'
import { formatDistanceToNow } from 'date-fns'
import { AlertCircle, UserPlus, CheckCircle, Edit2 } from 'lucide-react'

interface ActivityFeedProps {
  activities: Activity[]
}

const activityIcons = {
  church_created: AlertCircle,
  member_added: UserPlus,
  status_updated: CheckCircle,
  followup_scheduled: Edit2,
}

const activityColors = {
  church_created: 'bg-blue-500/10 text-blue-600',
  member_added: 'bg-green-500/10 text-green-600',
  status_updated: 'bg-purple-500/10 text-purple-600',
  followup_scheduled: 'bg-orange-500/10 text-orange-600',
}

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>

      {activities.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-sm text-muted-foreground">
            No activities yet. Start adding churches and members!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {activities.map((activity) => {
            const Icon =
              activityIcons[activity.type as keyof typeof activityIcons] ||
              AlertCircle
            const color =
              activityColors[activity.type as keyof typeof activityColors] ||
              'bg-gray-500/10 text-gray-600'

            return (
              <div key={activity.id} className="flex items-start gap-3 pb-3 border-b border-border last:border-0">
                <div className={`p-2 rounded-lg flex-shrink-0 ${color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {activity.description}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDistanceToNow(new Date(activity.createdAt), {
                      addSuffix: true,
                    })}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
