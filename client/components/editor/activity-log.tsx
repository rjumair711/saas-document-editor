'use client'

import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Card } from '@/components/ui/card'
import {
  Edit3,
  MessageSquare,
  Share2,
  UserPlus,
  Eye,
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface ActivityItem {
  id: string
  type: 'edit' | 'comment' | 'share' | 'invite' | 'view'
  user: string
  avatar: string
  description: string
  timestamp: Date
  details?: string
}

interface ActivityLogProps {
  activities: ActivityItem[]
}

export function ActivityLog({ activities }: ActivityLogProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'edit':
        return <Edit3 className="h-4 w-4" />
      case 'comment':
        return <MessageSquare className="h-4 w-4" />
      case 'share':
        return <Share2 className="h-4 w-4" />
      case 'invite':
        return <UserPlus className="h-4 w-4" />
      case 'view':
        return <Eye className="h-4 w-4" />
      default:
        return <Edit3 className="h-4 w-4" />
    }
  }

  return (
    <Card className="p-4">
      <h3 className="font-semibold text-foreground mb-4">Activity</h3>
      <div className="space-y-4">
        {activities.length === 0 ? (
          <p className="text-sm text-muted-foreground">No activity yet</p>
        ) : (
          activities.map((activity) => (
            <div key={activity.id} className="flex gap-4">
              {/* Timeline Dot */}
              <div className="flex flex-col items-center pt-1">
                <div className="rounded-full bg-primary/20 p-2 text-primary">
                  {getIcon(activity.type)}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <p className="text-sm font-medium text-foreground">
                    {activity.user}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {activity.description}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                </p>
                {activity.details && (
                  <p className="text-xs text-muted-foreground mt-1 italic">
                    {activity.details}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}
