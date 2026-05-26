'use client'

import { Check, AlertCircle, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SyncStatusProps {
  status: 'synced' | 'syncing' | 'error'
  lastSyncTime?: Date
  onRetry?: () => void
}

export function SyncStatus({
  status,
  lastSyncTime,
  onRetry,
}: SyncStatusProps) {
  if (status === 'synced') {
    return (
      <div className="flex items-center gap-2 text-green-600 text-xs">
        <Check className="h-4 w-4" />
        <span>All changes saved</span>
      </div>
    )
  }

  if (status === 'syncing') {
    return (
      <div className="flex items-center gap-2 text-amber-600 text-xs animate-pulse">
        <div className="h-2 w-2 rounded-full bg-amber-600 animate-pulse" />
        <span>Saving changes...</span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 text-destructive text-xs">
      <AlertCircle className="h-4 w-4" />
      <span>Sync failed</span>
      {onRetry && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onRetry}
          className="h-4 px-1 text-xs hover:bg-destructive/10"
        >
          <RotateCcw className="h-3 w-3" />
        </Button>
      )}
    </div>
  )
}
