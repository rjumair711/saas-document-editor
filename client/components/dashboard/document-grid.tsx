'use client'

import { DocumentCard } from './document-card'
import type { Document } from '@/lib/types'

interface DocumentGridProps {
  title: string
  documents: Document[]
  onStar?: (id: string) => void
  onDelete?: (
    id: string
  ) => Promise<void>
}

export function DocumentGrid({
  title,
  documents,
  onStar,
  onDelete,
}: DocumentGridProps) {
  if (documents.length === 0) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-foreground">{title}</h2>
        <div className="rounded-lg border border-dashed border-border bg-secondary/30 p-8 text-center">
          <p className="text-muted-foreground">No documents yet</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-foreground">{title}</h2>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {documents.map((doc) => (
          <DocumentCard
            onDelete={onDelete}
            key={doc.id}
            document={doc}
            onStar={onStar}
          />
        ))}
      </div>
    </div>
  )
}
