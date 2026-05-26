'use client'

import { Card } from '@/components/ui/card'

export function DocumentCardSkeleton() {
  return (
    <Card className="p-6 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="h-10 w-10 rounded-lg bg-secondary animate-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-secondary rounded animate-pulse w-3/4" />
            <div className="h-3 bg-secondary rounded animate-pulse w-1/2" />
          </div>
        </div>
        <div className="h-8 w-8 bg-secondary rounded animate-pulse" />
      </div>

      {/* Content */}
      <div className="space-y-2">
        <div className="h-3 bg-secondary rounded animate-pulse" />
        <div className="h-3 bg-secondary rounded animate-pulse w-5/6" />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="h-3 bg-secondary rounded animate-pulse w-1/3" />
        <div className="flex -space-x-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-6 w-6 rounded-full bg-secondary animate-pulse border-2 border-card"
            />
          ))}
        </div>
      </div>
    </Card>
  )
}

export function DocumentGridSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-6 bg-secondary rounded animate-pulse w-1/4" />
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <DocumentCardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}

export function EditorSkeleton() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 border-r border-border bg-card p-4 space-y-4">
        <div className="h-8 bg-secondary rounded animate-pulse" />
        <div className="h-10 bg-secondary rounded animate-pulse" />
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-8 bg-secondary rounded animate-pulse" />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <div className="border-b border-border bg-card p-4 flex items-center justify-between">
          <div className="h-8 bg-secondary rounded animate-pulse flex-1 max-w-xs" />
          <div className="flex gap-2">
            <div className="h-8 w-8 bg-secondary rounded animate-pulse" />
            <div className="h-8 w-8 bg-secondary rounded-full animate-pulse" />
          </div>
        </div>

        {/* Toolbar */}
        <div className="border-b border-border bg-card p-3 flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-8 w-8 bg-secondary rounded animate-pulse"
            />
          ))}
        </div>

        {/* Editor */}
        <div className="flex-1 p-8 space-y-4 overflow-y-auto">
          <div className="h-10 bg-secondary rounded animate-pulse w-3/4" />
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-4 bg-secondary rounded animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
