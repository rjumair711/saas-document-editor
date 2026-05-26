import { Server, Socket } from 'socket.io'

export function registerDocumentSockets(
  io: Server,
  socket: Socket
) {
  // Join document room
  socket.on(
    'join-document',
    (documentId: string) => {
      socket.join(documentId)

      console.log(
        `User joined document ${documentId}`
      )
    }
  )

  // Realtime document changes
  socket.on(
    'document-update',
    (data) => {
      socket
        .to(data.documentId)
        .emit(
          'receive-document-update',
          data
        )
    }
  )

  // Typing
  socket.on('typing', (data) => {
    socket
      .to(data.documentId)
      .emit(
        'user-typing',
        data
      )
  })

  // Cursor
  socket.on(
    'cursor-move',
    (data) => {
      socket
        .to(data.documentId)
        .emit(
          'cursor-update',
          data
        )
    }
  )

  // Disconnect
  socket.on(
    'disconnect',
    () => {
      console.log(
        'User disconnected'
      )
    }
  )
}