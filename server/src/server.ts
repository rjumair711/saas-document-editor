import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import http from 'http'
import { Server } from 'socket.io'
import collaborationRoutes from './routes/collaboration.routes'
import { prisma } from './config/db'

import authRoutes from './routes/auth.routes'
import documentRoutes from './routes/document.routes'
import versionRoutes from './routes/version.routes'

import { registerDocumentSockets } from './sockets/document.socket'
import { setupYjs } from './sockets/yjs.socket'

dotenv.config()

const app = express()

const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
})

app.use(cors())

app.use(express.json())

// Health route
app.get('/', (_, res) => {
  res.json({
    message:
      'Collaborative Editor API Running',
  })
})

// Store active users
const activeUsers = new Map()

// Socket Connection
io.on('connection', (socket) => {
  console.log(
    'Socket connected:',
    socket.id
  )

  // Existing collaboration sockets
  registerDocumentSockets(
    io,
    socket
  )

  // =========================
  // JOIN DOCUMENT ROOM
  // =========================
  socket.on(
    'join-document',
    ({
      documentId,
      user,
    }) => {
      socket.join(documentId)

      activeUsers.set(socket.id, {
        documentId,
        user,
      })

      const roomUsers =
        Array.from(
          activeUsers.values()
        ).filter(
          (u: any) =>
            u.documentId ===
            documentId
        )

      io.to(documentId).emit(
        'active-users',
        roomUsers.map(
          (u: any) => u.user
        )
      )

      console.log(
        `${user?.name} joined ${documentId}`
      )
    }
  )

  // =========================
  // REALTIME DOCUMENT SYNC
  // =========================
  socket.on(
    'send-changes',
    (data) => {
      socket
        .to(data.documentId)
        .emit(
          'receive-changes',
          data
        )
    }
  )

  // =========================
  // CURSOR MOVEMENT
  // =========================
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

  // =========================
  // TYPING INDICATOR
  // =========================
  socket.on(
    'typing',
    (data) => {
      socket
        .to(data.documentId)
        .emit(
          'user-typing',
          data
        )
    }
  )

  // =========================
  // DISCONNECT
  // =========================
  socket.on(
    'disconnect',
    () => {
      const userData =
        activeUsers.get(
          socket.id
        )

      if (userData) {
        activeUsers.delete(
          socket.id
        )

        const roomUsers =
          Array.from(
            activeUsers.values()
          ).filter(
            (u: any) =>
              u.documentId ===
              userData.documentId
          )

        io.to(
          userData.documentId
        ).emit(
          'active-users',
          roomUsers.map(
            (u: any) => u.user
          )
        )
      }

      console.log(
        'User disconnected:',
        socket.id
      )
    }
  )
})

// =========================
// YJS SETUP
// =========================
setupYjs(io)

// =========================
// DATABASE CONNECTION
// =========================
async function connectDB() {
  try {
    await prisma.$connect()

    console.log(
      'Database connected'
    )
  } catch (error) {
    console.error(
      'Database connection failed',
      error
    )
  }
}

connectDB()

// =========================
// API ROUTES
// =========================
app.use(
  '/api/auth',
  authRoutes
)

app.use(
  '/api/documents',
  documentRoutes
)

app.use(
  '/api/versions',
  versionRoutes
)

app.use(
  '/api/collaboration',
  collaborationRoutes
)

// =========================
// SERVER START
// =========================
const PORT =
  process.env.PORT || 5000

server.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  )
})