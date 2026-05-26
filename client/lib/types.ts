export type UserRole = 'owner' | 'editor' | 'viewer'
export type UserStatus = 'online' | 'offline' | 'away'
export type PermissionLevel = 'view' | 'edit'

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  status: UserStatus
  role: UserRole
  lastActive?: Date
}

export interface Document {
  id: string
  title: string
  content: string
  createdBy: User
  createdAt: Date
  updatedAt: Date
  collaborators: User[]
  permissions: Record<string, PermissionLevel>
  isLive: boolean
  editCount: number
  lastEditedBy?: User
  isStarred?: boolean
}

export interface Cursor {
  userId: string
  documentId: string
  position: number
  color: string
  isActive: boolean
  userName?: string
}

export interface Comment {
  id: string
  userId: string
  userName: string
  userAvatar: string
  content: string
  createdAt: Date
  resolved: boolean
  position?: number
}

export interface ActivityLog {
  id: string
  userId: string
  userName: string
  userAvatar: string
  action: string
  timestamp: Date
  documentId?: string
}

export interface Version {
  id: string
  documentId: string
  content: string
  createdBy: User
  createdAt: Date
  editCount: number
}

export interface CollaborationState {
  documentId: string
  activeUsers: User[]
  activeCursors: Record<string, Cursor>
  comments: Comment[]
  syncStatus: 'synced' | 'syncing' | 'error'
  lastSyncTime?: Date
  typingUsers: string[]
}
