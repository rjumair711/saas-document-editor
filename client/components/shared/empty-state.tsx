'use client'

import { Button } from '@/components/ui/button'
import { FileText, MessageSquare, Users } from 'lucide-react'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  icon?: ReactNode
  title: string
  description: string
  action?: {
    label: string
    onClick: () => void
  }
  variant?: 'default' | 'minimal' | 'compact'
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  variant = 'default',
}: EmptyStateProps) {
  if (variant === 'compact') {
    return (
      <div className="rounded-lg border border-dashed border-border bg-secondary/20 p-4 text-center">
        <p className="text-sm font-medium text-foreground mb-1">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    )
  }

  if (variant === 'minimal') {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-dashed border-border bg-gradient-to-b from-secondary/50 to-background p-12 text-center space-y-4">
      {icon ? (
        <div className="flex justify-center">{icon}</div>
      ) : (
        <div className="flex justify-center">
          <FileText className="h-12 w-12 text-muted-foreground/40" />
        </div>
      )}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          {description}
        </p>
      </div>
      {action && (
        <Button onClick={action.onClick} className="mt-4">
          {action.label}
        </Button>
      )}
    </div>
  )
}

export const emptyStates = {
  noDocuments: {
    icon: <FileText className="h-12 w-12 text-muted-foreground/40" />,
    title: 'No documents yet',
    description: 'Create your first document to get started collaborating with your team.',
  },
  noComments: {
    icon: <MessageSquare className="h-12 w-12 text-muted-foreground/40" />,
    title: 'No comments yet',
    description: 'Be the first to add a comment to this document.',
  },
  noCollaborators: {
    icon: <Users className="h-12 w-12 text-muted-foreground/40" />,
    title: 'No collaborators yet',
    description: 'Invite team members to collaborate on this document.',
  },
}
