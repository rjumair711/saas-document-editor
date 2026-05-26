'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Send, Check } from 'lucide-react'
import type { Comment } from '@/lib/types'
import { formatDistanceToNow } from 'date-fns'

interface CommentsPanelProps {
  comments: Comment[]
  onAddComment?: (content: string) => void
  onResolve?: (commentId: string) => void
}

export function CommentsPanel({
  comments,
  onAddComment,
  onResolve,
}: CommentsPanelProps) {
  const [newComment, setNewComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return

    setIsSubmitting(true)
    onAddComment?.(newComment)
    setNewComment('')
    await new Promise((resolve) => setTimeout(resolve, 200))
    setIsSubmitting(false)
  }

  const unresolvedComments = comments.filter((c) => !c.resolved)
  const resolvedComments = comments.filter((c) => c.resolved)

  return (
    <Card className="p-4 flex flex-col h-full space-y-4">
      <h3 className="font-semibold text-foreground">Comments</h3>

      {/* Comment Input */}
      <form onSubmit={handleSubmit} className="space-y-2">
        <Input
          placeholder="Add a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          disabled={isSubmitting}
          className="text-sm"
        />
        <Button
          type="submit"
          size="sm"
          disabled={!newComment.trim() || isSubmitting}
          className="w-full"
        >
          <Send className="h-3 w-3 mr-1" />
          Comment
        </Button>
      </form>

      {/* Comments List */}
      <div className="flex-1 overflow-y-auto space-y-4">
        {unresolvedComments.length === 0 && resolvedComments.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No comments yet
          </p>
        ) : (
          <>
            {/* Unresolved Comments */}
            {unresolvedComments.length > 0 && (
              <div className="space-y-2">
                {unresolvedComments.map((comment) => (
                  <div
                    key={comment.id}
                    className="rounded-lg border border-border bg-secondary/30 p-3 space-y-2"
                  >
                    <div className="flex items-center gap-2 justify-between">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage
                            src={comment.userAvatar}
                            alt={comment.userName}
                          />
                          <AvatarFallback>
                            {comment.userName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs font-medium text-foreground">
                          {comment.userName}
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6"
                        onClick={() => onResolve?.(comment.id)}
                        title="Resolve"
                      >
                        <Check className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-xs text-foreground">{comment.content}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(comment.createdAt, { addSuffix: true })}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Resolved Comments */}
            {resolvedComments.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground uppercase">
                  Resolved
                </p>
                {resolvedComments.map((comment) => (
                  <div
                    key={comment.id}
                    className="rounded-lg border border-border/50 bg-muted/30 p-3 space-y-2 opacity-60"
                  >
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage
                          src={comment.userAvatar}
                          alt={comment.userName}
                        />
                        <AvatarFallback>
                          {comment.userName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs font-medium text-foreground">
                        {comment.userName}
                      </span>
                    </div>
                    <p className="text-xs text-foreground">{comment.content}</p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </Card>
  )
}
