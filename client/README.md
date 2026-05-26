DocFlow — Real-Time Collaborative Document Editor

A modern SaaS-style real-time collaborative document editor built with Next.js, TypeScript, Node.js, Socket.io, and Prisma.

DocFlow enables multiple users to collaborate on documents simultaneously with live presence tracking, cursor sharing, version history, authentication, and role-based permissions.

🚀 Features
🔐 Authentication System
JWT-based authentication
Protected routes
Persistent login sessions
Simulated OAuth login buttons
Google
GitHub
Microsoft
📄 Document Management
Create documents
Rename documents
Delete documents
Recent documents dashboard
Shared documents
Document persistence using database
⚡ Real-Time Collaboration
Live document syncing
Multi-user collaboration
Typing indicators
Active collaborator tracking
Real-time cursor presence
Socket.io powered collaboration engine
👥 Presence & Collaboration
Online/offline user status
Active users panel
Colored live cursors
Presence synchronization
🛡️ Permissions System
Owner role
Editor role
Viewer role
Role-based editing restrictions
🕘 Version History
Version snapshots
Restore previous versions
Timeline-based version tracking
Edit metadata storage
🎨 Modern SaaS UI
Responsive dashboard
Clean modern interface
Professional collaboration layout
Sidebar navigation
Workspace experience similar to Notion/Figma/Google Docs
🏗️ Tech Stack
Frontend
Next.js 15
React
TypeScript
Tailwind CSS
Shadcn UI
Socket.io Client
Backend
Node.js
Express.js
TypeScript
Socket.io
JWT Authentication
Database
PostgreSQL
Prisma ORM
Realtime
Socket.io
WebSocket rooms
Presence broadcasting
📂 Project Structure
docflow/
│
├── client/                 # Frontend app
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── context/
│   ├── lib/
│   └── styles/
│
├── server/                 # Backend app
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── sockets/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   │
│   └── prisma/
│
└── README.md
⚙️ Environment Variables
Backend (server/.env)
DATABASE_URL="postgresql://postgres:password@localhost:5432/docflow"

JWT_SECRET="your_jwt_secret"

PORT=5000
Frontend (client/.env.local)
NEXT_PUBLIC_API_URL=http://localhost:5000/api

NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
🗄️ Database Setup
Install dependencies
cd server

npm install
Generate Prisma client
npx prisma generate
Push database schema
npx prisma db push
▶️ Running the Project
Start Backend
cd server

npm run dev

Backend runs on:

http://localhost:5000
Start Frontend
cd client

npm install

npm run dev

Frontend runs on:

http://localhost:3000
🔌 API Endpoints
Authentication
Method	Endpoint	Description
POST	/api/auth/register	Register user
POST	/api/auth/login	Login user
Documents
Method	Endpoint	Description
GET	/api/documents	Get all documents
POST	/api/documents	Create document
GET	/api/documents/:id	Get document
PATCH	/api/documents/:id	Update document
DELETE	/api/documents/:id	Delete document
Versions
Method	Endpoint	Description
POST	/api/versions/:documentId	Create snapshot
GET	/api/versions/:documentId	Get versions
POST	/api/versions/restore/:versionId	Restore version
🔄 Real-Time Collaboration Flow
User edits document
        ↓
Socket event emitted
        ↓
Server broadcasts updates
        ↓
Connected collaborators receive changes
        ↓
UI updates instantly
🧠 Conflict Resolution Strategy

Currently the project uses:

Socket.io event broadcasting
Shared realtime synchronization

Planned future upgrade:

Yjs CRDT engine
Conflict-free concurrent editing
Advanced operational transforms
🛡️ Authentication Flow
User Login
    ↓
JWT Generated
    ↓
Token Stored in Local Storage
    ↓
Protected API Access
    ↓
Middleware Verifies Token
📸 Core Features Demonstrated

✅ Authentication
✅ Protected routes
✅ Realtime collaboration
✅ Cursor tracking
✅ Presence system
✅ Role permissions
✅ Version history
✅ CRUD operations
✅ WebSocket architecture
✅ Database persistence

📈 Future Improvements
Full Yjs integration
Redis caching
Shareable invite links
Rich text TipTap editor
File uploads
Offline collaboration
Reconnection recovery
Toast notifications
Advanced search
Mobile optimization
👨‍💻 Author

Muhammad Umair

Built as a modern internship-level SaaS collaboration platform demonstrating:

Full-stack development
Real-time systems
WebSocket architecture
Database design
Authentication systems
Collaborative UX engineering
📄 License

This project is for educational and internship evaluation purposes.