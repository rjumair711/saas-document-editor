'use client'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertTriangle, X } from 'lucide-react'
import { useState } from 'react'

interface ErrorBannerProps {
  message: string
  onDismiss?: () => void
  autoClose?: number
}

export function ErrorBanner({
  message,
  onDismiss,
  autoClose = 5000,
}: ErrorBannerProps) {
  const [isVisible, setIsVisible] = useState(true)

  const handleDismiss = () => {
    setIsVisible(false)
    onDismiss?.()
  }

  if (!isVisible) return null

  return (
    <Alert className="border-destructive/50 bg-destructive/10 text-destructive mb-4">
      <AlertTriangle className="h-4 w-4" />
      <AlertDescription className="flex items-center justify-between gap-4">
        <span>{message}</span>
        <button
          onClick={handleDismiss}
          className="ml-auto text-destructive/60 hover:text-destructive transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </AlertDescription>
    </Alert>
  )
}
