import { Server } from 'socket.io'
import * as Y from 'yjs'

const docs = new Map<string, Y.Doc>()

export function setupYjs(io: Server) {
  io.on('connection', (socket) => {
    socket.on(
      'join-yjs-document',
      ({ documentId }) => {
        socket.join(documentId)

        let ydoc = docs.get(documentId)

        if (!ydoc) {
          ydoc = new Y.Doc()

          docs.set(
            documentId,
            ydoc
          )
        }

        socket.on(
          'yjs-update',
          (update: Uint8Array) => {
            Y.applyUpdate(
              ydoc!,
              update
            )

            socket
              .to(documentId)
              .emit(
                'yjs-update',
                update
              )
          }
        )
      }
    )
  })
}