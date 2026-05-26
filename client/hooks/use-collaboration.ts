'use client'

import {
  useState,
  useCallback,
  useEffect,
} from 'react'

import type {
  CollaborationState,
  Comment,
  User,
} from '@/lib/types'

import { socket } from '@/lib/socket'

export function useCollaboration(
  documentId: string
) {
  const [state, setState] =
    useState<CollaborationState>({
      documentId,

      activeUsers: [],

      activeCursors: {},

      comments: [],

      syncStatus: 'synced',

      lastSyncTime: new Date(),

      typingUsers: [],
    })

  // Realtime shared content
  const [
    receiveDocumentContent,
    setReceiveDocumentContent,
  ] = useState('')

  // Join room
  useEffect(() => {
    socket.emit(
      'join-document',
      documentId
    )
  }, [documentId])

  // Receive document updates
  useEffect(() => {
    function handleReceiveUpdate(
      data: any
    ) {
      if (
        data.documentId ===
        documentId
      ) {
        setReceiveDocumentContent(
          data.content
        )
      }
    }

    socket.on(
      'receive-document-update',
      handleReceiveUpdate
    )

    return () => {
      socket.off(
        'receive-document-update',
        handleReceiveUpdate
      )
    }
  }, [documentId])

  // Emit document updates
  const emitDocumentUpdate =
    useCallback(
      (content: string) => {
        socket.emit(
          'document-update',
          {
            documentId,
            content,
          }
        )
      },
      [documentId]
    )

  // Active users
  useEffect(() => {
    function handleActiveUsers(
      users: User[]
    ) {
      setState((prev) => ({
        ...prev,
        activeUsers: users,
      }))
    }

    socket.on(
      'active-users',
      handleActiveUsers
    )

    return () => {
      socket.off(
        'active-users',
        handleActiveUsers
      )
    }
  }, [])

  // Cursor updates
  useEffect(() => {
    function handleCursorUpdate(
      data: any
    ) {
      if (
        data.documentId !==
        documentId
      )
        return

      setState((prev) => ({
        ...prev,

        activeCursors: {
          ...prev.activeCursors,

          [data.userId]: {
            userId: data.userId,

            documentId,

            position:
              data.position,

            color:
              data.color ||
              [
                '#3b82f6',
                '#a855f7',
                '#ec4899',
                '#f59e0b',
                '#14b8a6',
                '#f97316',
              ][Math.floor(Math.random() * 6)],

            isActive: true,

            userName:
              data.userName,
          },
        },
      }))
    }

    socket.on(
      'cursor-update',
      handleCursorUpdate
    )

    return () => {
      socket.off(
        'cursor-update',
        handleCursorUpdate
      )
    }
  }, [documentId])

  // Typing
  useEffect(() => {
    function handleTyping(
      data: any
    ) {
      if (
        data.documentId !==
        documentId
      )
        return

      const userId =
        data.userId

      setState((prev) => ({
        ...prev,

        typingUsers: [
          ...new Set([
            ...prev.typingUsers,
            userId,
          ]),
        ],
      }))

      setTimeout(() => {
        setState((prev) => ({
          ...prev,

          typingUsers:
            prev.typingUsers.filter(
              (id) =>
                id !== userId
            ),
        }))
      }, 2000)
    }

    socket.on(
      'user-typing',
      handleTyping
    )

    return () => {
      socket.off(
        'user-typing',
        handleTyping
      )
    }
  }, [documentId])

  // Emit typing
  const addTypingUser =
    useCallback(
      (userId: string) => {
        socket.emit('typing', {
          documentId,
          userId,
        })
      },
      [documentId]
    )

  // Emit cursor
  const updateCursor =
    useCallback(
      (
        userId: string,
        position: number,
        userName?: string
      ) => {
        socket.emit(
          'cursor-move',
          {
            documentId,
            userId,
            position,
            userName,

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
                Math.random() * 6
              )
              ],
          }
        )
      },
      [documentId]
    )

  // Sync status
  const syncDocument =
    useCallback(async () => {
      setState((prev) => ({
        ...prev,
        syncStatus: 'syncing',
      }))

      await new Promise(
        (resolve) =>
          setTimeout(
            resolve,
            500
          )
      )

      setState((prev) => ({
        ...prev,
        syncStatus: 'synced',

        lastSyncTime:
          new Date(),
      }))
    }, [])

  // Comments
  const addComment =
    useCallback(
      (
        content: string,
        userId: string = '1'
      ) => {
        const comment: Comment =
        {
          id: Date.now().toString(),

          userId,

          userName:
            'Collaborator',

          userAvatar: '',

          content,

          createdAt:
            new Date(),

          resolved: false,
        }

        setState((prev) => ({
          ...prev,

          comments: [
            ...prev.comments,
            comment,
          ],
        }))
      },
      []
    )

  // Resolve comments
  const resolveComment =
    useCallback(
      (commentId: string) => {
        setState((prev) => ({
          ...prev,

          comments:
            prev.comments.map(
              (c) =>
                c.id ===
                  commentId
                  ? {
                    ...c,
                    resolved:
                      !c.resolved,
                  }
                  : c
            ),
        }))
      },
      []
    )

  return {
    ...state,

    receiveDocumentContent,

    emitDocumentUpdate,

    addTypingUser,

    updateCursor,

    syncDocument,

    addComment,

    resolveComment,
  }
}