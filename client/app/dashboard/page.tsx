'use client'

import {
  useEffect,
  useState,
  useCallback,
} from 'react'

import { useRouter } from 'next/navigation'

import { StatisticCards } from '@/components/dashboard/statistics-cards'

import { DocumentGrid } from '@/components/dashboard/document-grid'

import { ActivityFeed } from '@/components/dashboard/activity-feed'

import { useDocument } from '@/hooks/use-document'

import { useAuth } from '@/context/auth-context'

import { Button } from '@/components/ui/button'
import { deleteDocument } from '@/lib/api/documents'

export default function DashboardPage() {
  const router = useRouter()

  const { user, loading } = useAuth()

  const {
    documents,
    getAllDocuments,
    createNewDocument,
    removeDocument,
  } = useDocument()

  const [creating, setCreating] =
    useState(false)

  // Protect route
  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login')
    }
  }, [user, loading, router])

  // Load documents
  useEffect(() => {
    if (user) {
      getAllDocuments()
    }
  }, [user, getAllDocuments])

  const handleCreateDocument =
    useCallback(async () => {
      try {
        setCreating(true)

        const newDoc =
          await createNewDocument(
            'Untitled Document',
            ''
          )

        if (newDoc) {
          router.push(
            `/editor/${newDoc.id}`
          )
        }
      } catch (error) {
        console.error(error)
      } finally {
        setCreating(false)
      }
    }, [createNewDocument, router])

  const handleDelete =
    useCallback(
      async (docId: string) => {
        try {
          await removeDocument(docId)
        } catch (error) {
          console.error(error)
        }
      },
      [removeDocument]
    )
  console.log('HANDLER CALLED')
  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    )
  }



  const recentDocs = [...documents]
    .sort(
      (a, b) =>
        b.updatedAt.getTime() -
        a.updatedAt.getTime()
    )
    .slice(0, 6)

  return (
    <div className="space-y-8 p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">
            Welcome back, {user.name}
          </h1>

          <p className="text-muted-foreground">
            You have {documents.length}{' '}
            documents
          </p>
        </div>

        <Button
          onClick={handleCreateDocument}
          disabled={creating}
        >
          {creating
            ? 'Creating...'
            : 'New Document'}
        </Button>
      </div>

      {/* Statistics */}
      <StatisticCards
        totalDocuments={documents.length}
        activeUsers={1}
        liveEdits={
          documents.filter((d) => d.isLive)
            .length
        }
      />

      {/* Content */}
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <DocumentGrid
            title="Recent Documents"
            documents={recentDocs}
            onDelete={handleDelete}
            onStar={() => { }}
          />
        </div>

        <div className="space-y-6">
          <ActivityFeed activities={[]} />
        </div>
      </div>
    </div>
  )
}