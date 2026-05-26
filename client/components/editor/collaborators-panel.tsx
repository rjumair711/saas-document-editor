'use client'

import { Card } from '@/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import type { User } from '@/lib/types'

interface CollaboratorsPanelProps {
  activeUsers: User[]
  typingUsers?: string[]
}

export function CollaboratorsPanel({
  activeUsers,
  typingUsers = [],
}: CollaboratorsPanelProps) {

  const uniqueUsers = activeUsers
    .filter(Boolean)
    .filter(
      (user, index, self) =>
        index ===
        self.findIndex(
          (u) => u?.id === user?.id
        )
    )

  return (
    <Card className="p-4 space-y-4">
      <h3 className="font-semibold text-foreground">Editing Now</h3>
      <div className="space-y-3">
        {uniqueUsers.length === 0 ? (
          <p className="text-sm text-muted-foreground">No active collaborators</p>
        ) : (
          uniqueUsers.map((user) => (
            <div key={user.id} className="flex items-center gap-3 justify-between">
              <div className="flex items-center gap-3 flex-1">
                <div className="relative">
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={user?.avatar || ''}
                      alt={user?.name || 'User'}
                    />
                    <AvatarFallback>
                      {user?.name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card ${user.status === 'online'
                      ? 'bg-green-500'
                      : user.status === 'away'
                        ? 'bg-amber-500'
                        : 'bg-gray-500'
                      }`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground truncate">
                    {user?.name || 'Unknown User'}
                  </p>
                  {typingUsers.includes(user.id) ? (
                    <p className="text-xs text-primary animate-pulse">typing...</p>
                  ) : (
                    <p className="text-xs text-muted-foreground capitalize">
                      {user?.status || 'online'}
                    </p>
                  )}
                </div>
              </div>
              <Badge variant="outline" className="text-xs">
                {user?.role || 'editor'}
              </Badge>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}
