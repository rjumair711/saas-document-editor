'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Trash } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  FileText,
  MoreVertical,
  Share2,
  Trash2,
  Star,
  Zap,
} from 'lucide-react'
import type { Document } from '@/lib/types'
import { formatDistanceToNow } from 'date-fns'

interface DocumentCardProps {
  document: Document
  onStar?: (id: string) => void
  onDelete?: (id: string) => Promise<void>
}

export function DocumentCard({ document, onStar, onDelete }: DocumentCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  return (
    <Link href={`/dashboard/editor/${document.id}`}>
      <Card
        className="group relative overflow-hidden transition-all duration-200 hover:shadow-md-soft hover:border-primary/50 cursor-pointer h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="p-6 space-y-4">
          {/* Header with Icon and Menu */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground line-clamp-2">
                  {document.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Last updated{' '}
                  {new Date(document.updatedAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {isHovered && (
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={(e) => {
                    e.preventDefault()
                    setShowMenu(!showMenu)
                  }}
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>

                {showMenu && (
                  <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-border bg-background shadow-2xl backdrop-blur-md z-50 overflow-hidden">
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-2 rounded-none hover:bg-muted/80 transition-colors"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault()
                        onStar?.(document.id)
                        setShowMenu(false)
                      }}
                    >
                      <Star className="h-4 w-4" />
                      {document.isStarred ? 'Unstar' : 'Star'}
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-2 rounded-none hover:bg-muted/80 transition-colors"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault()
                        setShowMenu(false)
                      }}
                    >
                      <Share2 className="h-4 w-4" />
                      Share
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start gap-2 rounded-none hover:bg-red-500/10 text-red-500"
                      onClick={async (e) => {
                        console.log('DELETE CLICKED')
                        e.preventDefault()
                        e.stopPropagation()

                        const confirmed =
                          confirm(
                            'Delete this document?'
                          )

                        if (!confirmed) return

                        try {
                          await onDelete?.(
                            document.id
                          )

                          setShowMenu(false)
                        } catch (error) {
                          console.error(error)
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Content Preview */}
          <p className="text-sm text-muted-foreground line-clamp-2">
            {document.content}
          </p>

          {/* Metadata */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                Edited {formatDistanceToNow(document.updatedAt, { addSuffix: true })}
              </span>
              {document.isLive && (
                <span className="inline-flex items-center gap-1 text-primary">
                  <Zap className="h-3 w-3" />
                  Live
                </span>
              )}
            </div>

            {/* Collaborators */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {document.collaborators.length} {document.collaborators.length === 1 ? 'member' : 'members'}
              </span>
              <div className="flex -space-x-1">
                {document.collaborators.slice(0, 3).map((collab) => (
                  <div
                    key={collab.id}
                    className="flex h-6 w-6 items-center justify-center rounded-full border border-card bg-secondary text-xs font-semibold text-foreground"
                    title={collab.name}
                  >
                    {collab.name.charAt(0)}
                  </div>
                ))}
                {document.collaborators.length > 3 && (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full border border-card bg-muted text-xs font-semibold text-muted-foreground">
                    +{document.collaborators.length - 3}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
