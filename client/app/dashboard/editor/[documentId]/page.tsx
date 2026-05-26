'use client'

import {
  use,
  useEffect,
  useState,
} from 'react'

import { Toolbar } from '@/components/editor/toolbar'
import { EditorArea } from '@/components/editor/editor-area'
import { CollaboratorsPanel } from '@/components/editor/collaborators-panel'
import { CommentsPanel } from '@/components/editor/comments-panel'
import { VersionHistoryModal } from '@/components/modals/version-history-modal'
import { useDocument } from '@/hooks/use-document'
import { useCollaboration } from '@/hooks/use-collaboration'
import { createVersion } from '@/lib/api/versions'
import { ShareModal } from '@/components/modals/share-modal'

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'

import { Button } from '@/components/ui/button'

interface EditorPageProps {
  params: Promise<{
    documentId: string
  }>
}

export default function EditorPage({
  params,
}: EditorPageProps) {
  const { documentId } =
    use(params)

  // Document hook
  const {
    document,
    isLoading,
    getSingleDocument,
    updateSingleDocument,
  } = useDocument()

  // Collaboration hook
  const {
    activeUsers,
    activeCursors,
    comments,
    syncStatus,
    typingUsers,

    receiveDocumentContent,
    emitDocumentUpdate,

    addTypingUser,
    addComment,
    resolveComment,
    syncDocument,
  } = useCollaboration(
    documentId
  )

  const [
    versionModalOpen,
    setVersionModalOpen,
  ] = useState(false)

  const [
    shareModalOpen,
    setShareModalOpen,
  ] = useState(false)

  // Load document
  useEffect(() => {
    getSingleDocument(
      documentId
    )
  }, [
    documentId,
    getSingleDocument,
  ])

  // Realtime remote sync
  useEffect(() => {
    if (
      !document ||
      !receiveDocumentContent
    )
      return

    if (
      receiveDocumentContent !==
      document.content
    ) {
      updateSingleDocument(
        document.id,
        {
          content:
            receiveDocumentContent,
        }
      )
    }
  }, [
    receiveDocumentContent,
    document,
    updateSingleDocument,
  ])

  // Autosave versions
  useEffect(() => {
    if (!document) return
    if (!document.content.trim()) return
    const timer =
      setTimeout(
        async () => {
          syncDocument()

          try {
            await createVersion(
              document.id,
              document.content
            )
          } catch (error) {
            console.error(
              'Version save failed'
            )
          }
        },
        5000
      )

    return () =>
      clearTimeout(timer)
  }, [
    document,
    syncDocument,
  ])

  // Fake typing
  useEffect(() => {
    const timer =
      setInterval(() => {
        if (!activeUsers.length) return
        const randomUser =
          activeUsers[
          Math.floor(
            Math.random() *
            activeUsers.length
          )
          ]

        if (
          Math.random() >
          0.7 &&
          randomUser
        ) {
          addTypingUser(
            randomUser.id
          )
        }
      }, 3000)

    return () =>
      clearInterval(timer)
  }, [
    activeUsers,
    addTypingUser,
  ])

  // Loading
  if (isLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <p className="text-muted-foreground">
          Loading document...
        </p>
      </div>
    )
  }

  // Missing doc
  if (!document) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <p className="text-muted-foreground">
          Document not found
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Main */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Version Button */}
        <div className="flex items-center justify-end border-b border-border px-6 py-3 gap-2">
          <Button
            variant="outline"
            onClick={() =>
              setVersionModalOpen(
                true
              )
            }
          >
            Version History
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              setShareModalOpen(true)
            }
          >
            Share
          </Button>
          <ShareModal
            open={shareModalOpen}
            onOpenChange={
              setShareModalOpen
            }
            documentId={document.id}
          />
        </div>

        {/* Toolbar */}
        <Toolbar
          onBold={() => { }}
          onItalic={() => { }}
          onUnderline={() => { }}
          onHeading={() => { }}
          onUndo={() => { }}
          onRedo={() => { }}
        />

        {/* Editor */}
        <EditorArea
          activeCursors={
            activeCursors
          }
          document={document}
          syncStatus={
            syncStatus as any
          }
          canEdit={true}
          onTitleChange={(
            title
          ) =>
            updateSingleDocument(
              document.id,
              {
                title,
              }
            )
          }
          onContentChange={(
            content
          ) => {
            updateSingleDocument(
              document.id,
              {
                content,
              }
            )

            emitDocumentUpdate(
              content
            )
          }}
        />
      </div>

      {/* Sidebar */}
      <div className="w-80 overflow-y-auto border-l border-border bg-card">
        <Tabs
          defaultValue="collaborators"
          className="flex h-full flex-col"
        >
          <TabsList className="w-full rounded-none border-b border-border bg-background/50">
            <TabsTrigger
              value="collaborators"
              className="flex-1"
            >
              People
            </TabsTrigger>

            <TabsTrigger
              value="comments"
              className="flex-1"
            >
              Comments
              {comments.length >
                0 &&
                ` (${comments.length})`}
            </TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-hidden">
            <TabsContent
              value="collaborators"
              className="h-full p-4"
            >
              <CollaboratorsPanel
                activeUsers={
                  activeUsers
                }
                typingUsers={
                  typingUsers
                }
              />
            </TabsContent>

            <TabsContent
              value="comments"
              className="flex h-full flex-col"
            >
              <CommentsPanel
                comments={comments}
                onAddComment={
                  addComment
                }
                onResolve={
                  resolveComment
                }
              />
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Version Modal */}
      <VersionHistoryModal
        open={versionModalOpen}
        onOpenChange={
          setVersionModalOpen
        }
        documentId={document.id}
      />
    </div>
  )
}