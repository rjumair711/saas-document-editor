'use client'

import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import type { User } from '@/lib/types'

interface PresenceIndicatorsProps {
  users: User[]
  maxDisplay?: number
}

export function PresenceIndicators({
  users,
  maxDisplay = 4,
}: PresenceIndicatorsProps) {
  const displayUsers = users.slice(0, maxDisplay)
  const hiddenCount = Math.max(0, users.length - maxDisplay)

  return (
    <div className="flex items-center -space-x-2">
      {displayUsers.map((user, idx) => (
        <div key={user.id} className="group relative">
          <div className="relative">
            <Avatar className="h-8 w-8 border-2 border-background hover-glow">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div
              className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-background ${
                user.status === 'online'
                  ? 'bg-green-500 animate-pulse'
                  : user.status === 'away'
                    ? 'bg-amber-500'
                    : 'bg-gray-500'
              }`}
            />
          </div>
          {/* Tooltip */}
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-foreground text-background text-xs rounded px-2 py-1 whitespace-nowrap z-10 pointer-events-none">
            {user.name}
          </div>
        </div>
      ))}

      {hiddenCount > 0 && (
        <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-semibold text-muted-foreground hover-glow">
          +{hiddenCount}
        </div>
      )}
    </div>
  )
}
