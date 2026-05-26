'use client'

import {
  useState,
  useRef,
  useEffect,
} from 'react'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import * as Y from 'yjs'

import {
  ydoc,
  ytext,
} from '@/lib/yjs'

import {
  Zap,
  Save,
  Download,
  Share2,
} from 'lucide-react'

import type { Document } from '@/lib/types'

import { socket } from '@/lib/socket'

interface EditorAreaProps {
  activeCursors?: Record<string, any>
  document: Document
  syncStatus?: 'synced' | 'syncing' | 'error'
  canEdit?: boolean

  onTitleChange?: (
    title: string
  ) => void

  onContentChange?: (
    content: string
  ) => void
}

export function EditorArea({
  document,
  syncStatus = 'synced',
  activeCursors = {},
  onTitleChange,
  canEdit,
  onContentChange,
}: EditorAreaProps) {
  const [title, setTitle] =
    useState(document.title)

  const [content, setContent] =
    useState(document.content)

  const contentRef =
    useRef<HTMLTextAreaElement>(null)

  // Sync document state
  useEffect(() => {
    setTitle(document.title)

    setContent(document.content)
  }, [document])

  // Join room
  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem('user') || '{}'
    )

    socket.emit('join-document', {
      documentId: document.id,
      user,
    })

    console.log(
      'Joined document:',
      document.id
    )
  }, [document.id])



  useEffect(() => {
    socket.emit(
      'join-yjs-document',
      {
        documentId: document.id,
      }
    )

    const updateHandler = (
      update: Uint8Array
    ) => {
      Y.applyUpdate(
        ydoc,
        update
      )
    }

    socket.on(
      'yjs-update',
      updateHandler
    )

    ydoc.on(
      'update',
      (update: Uint8Array) => {
        socket.emit(
          'yjs-update',
          update
        )
      }
    )

    const observer = () => {
      setContent(
        ytext.toString()
      )
    }

    ytext.observe(observer)

    return () => {
      socket.off(
        'yjs-update',
        updateHandler
      )

      ytext.unobserve(observer)
    }
  }, [document.id])

  // Receive realtime content
  useEffect(() => {
    function receiveChanges(data: any) {
      if (
        data.documentId === document.id
      ) {
        setContent(data.content)
      }
    }

    socket.on(
      'receive-changes',
      receiveChanges
    )

    return () => {
      socket.off(
        'receive-changes',
        receiveChanges
      )
    }
  }, [document.id])

  // Title
  const handleTitleChange = (
    newTitle: string
  ) => {
    setTitle(newTitle)

    onTitleChange?.(newTitle)
  }

  // Content
  const handleContentChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const newContent = e.target.value

    const current =
      ytext.toString()

    ytext.delete(
      0,
      current.length
    )

    ytext.insert(
      0,
      newContent
    )

    onContentChange?.(newContent)


    socket.emit('typing', {
      documentId: document.id,
    })
  }

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      {/* Header */}
      <div className="sticky top-16 z-20 space-y-4 border-b border-border bg-background p-6">
        {/* Title */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <Input
              value={title}
              onChange={(e) =>
                handleTitleChange(
                  e.target.value
                )
              }
              className="border-0 bg-transparent px-0 py-0 text-3xl font-bold focus-visible:bg-secondary/50 focus-visible:ring-0"
              placeholder="Document Title"
            />
          </div>

          {/* Sync */}
          <div className="flex items-center gap-2">
            {syncStatus ===
              'syncing' && (
                <div className="animate-pulse text-xs text-amber-500 flex items-center gap-1">
                  <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                  Syncing...
                </div>
              )}

            {syncStatus ===
              'synced' && (
                <div className="text-xs text-green-500 flex items-center gap-1">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  Synced
                </div>
              )}

            {syncStatus ===
              'error' && (
                <div className="text-xs text-red-500 flex items-center gap-1">
                  <div className="h-2 w-2 rounded-full bg-red-500" />
                  Error
                </div>
              )}
          </div>
        </div>

        {/* Info */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <span>
              {document.editCount} edits
            </span>

            {document.isLive && (
              <>
                <span>•</span>

                <span className="text-primary inline-flex items-center gap-1">
                  <Zap className="h-3 w-3" />
                  Live
                </span>
              </>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
            >
              <Save className="mr-2 h-4 w-4" />
              Save
            </Button>

            <Button
              variant="outline"
              size="sm"
            >
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>

            <Button
              variant="outline"
              size="sm"
            >
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
          </div>
        </div>
      </div>

      {/* Editor */}
      <div className="relative flex-1 overflow-y-auto p-8">
        <div className="mx-auto max-w-4xl relative">
          {/* LIVE CURSORS */}
          {Object.values(
            activeCursors
          ).map((cursor: any) => (
            <div
              key={cursor.userId}
            >
              {/* Cursor line */}
              <div
                className="absolute z-50 w-[3px] rounded-full animate-pulse"
                style={{
                  backgroundColor:
                    cursor.color,

                  left:
                    (cursor.position || 0) %
                    700 +
                    20,

                  top: 180,

                  height: 28,
                }}
              />

              {/* User label */}
              <div
                className="absolute z-50 rounded-md px-2 py-1 text-xs font-medium text-white shadow-lg"
                style={{
                  backgroundColor:
                    cursor.color,

                  left:
                    (cursor.position || 0) %
                    700 +
                    10,

                  top: 150,
                }}
              >
                {cursor.userName ||
                  'User'}
              </div>
            </div>
          ))}

          {/* Textarea */}
          <textarea
            readOnly={!canEdit}
            ref={contentRef}
            value={content}
            onChange={
              handleContentChange
            }
            onSelect={(e) => {
              const user =
                JSON.parse(
                  localStorage.getItem(
                    'user'
                  ) || '{}'
                )

              const position =
                e.currentTarget
                  .selectionStart

              socket.emit(
                'cursor-move',
                {
                  documentId:
                    document.id,

                  userId:
                    user.id,

                  userName:
                    user.name,

                  position,

                  color:
                    [
                      '#3b82f6',
                      '#a855f7',
                      '#ec4899',
                      '#f59e0b',
                      '#14b8a6',
                      '#f97316',
                    ][
                    Math.floor(
                      Math.random() *
                      6
                    )
                    ],
                }
              )
            }}
            className="min-h-[600px] w-full resize-none bg-transparent text-base leading-relaxed text-foreground placeholder-muted-foreground focus:outline-none"
            placeholder="Start writing your collaborative document..."
          />

          {!content && (
            <div className="mt-10 rounded-lg border-2 border-dashed border-border bg-secondary/20 p-8 text-center">
              <p className="text-sm text-muted-foreground">
                Start typing to begin
                realtime collaboration.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}