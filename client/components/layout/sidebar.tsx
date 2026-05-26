'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  FileText,
  Home,
  Users,
  Settings,
  HelpCircle,
  ChevronDown,
  Plus,
  ChevronLeft,
  ChevronRight,
  Star,
} from 'lucide-react'
import { mockUsers } from '@/lib/mock-data'

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const storageUsed = 2.4
  const storageTotal = 5

  return (
    <div
      className={`flex flex-col border-r border-border bg-card transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      } h-screen overflow-y-auto`}
    >
      {/* Logo and Collapse Button */}
      <div className="flex items-center justify-between border-b border-border p-4">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-gradient-to-br from-primary to-accent p-2">
              <FileText className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-foreground">DocFlow</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Create Button */}
      <div className="border-b border-border p-4">
        <Button className="w-full" size={isCollapsed ? 'icon' : 'default'}>
          <Plus className="h-4 w-4" />
          {!isCollapsed && 'New Document'}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 p-4">
        <Link href="/dashboard">
          <Button
            variant="ghost"
            className="w-full justify-start"
            size={isCollapsed ? 'icon' : 'default'}
          >
            <Home className="h-4 w-4" />
            {!isCollapsed && 'Home'}
          </Button>
        </Link>

        <Button
          variant="ghost"
          className="w-full justify-start"
          size={isCollapsed ? 'icon' : 'default'}
        >
          <Star className="h-4 w-4" />
          {!isCollapsed && 'Starred'}
        </Button>

        <Button
          variant="ghost"
          className="w-full justify-start"
          size={isCollapsed ? 'icon' : 'default'}
        >
          <Users className="h-4 w-4" />
          {!isCollapsed && 'Shared'}
        </Button>
      </nav>

      {/* Team Members Section */}
      <div className="border-t border-border p-4">
        {!isCollapsed && (
          <>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Team Members
            </p>
            <div className="flex -space-x-2">
              {mockUsers.slice(0, 3).map((user) => (
                <div
                  key={user.id}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-primary text-xs font-semibold text-primary-foreground"
                  title={user.name}
                >
                  {user.name.charAt(0)}
                </div>
              ))}
              {mockUsers.length > 3 && (
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-muted text-xs font-semibold text-muted-foreground">
                  +{mockUsers.length - 3}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Storage Section */}
      <div className="border-t border-border p-4">
        {!isCollapsed && (
          <>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Storage
            </p>
            <div className="mb-2 space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{storageUsed}GB</span>
                <span>{storageTotal}GB</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all"
                  style={{ width: `${(storageUsed / storageTotal) * 100}%` }}
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4 space-y-2">
        <Button
          variant="ghost"
          className="w-full justify-start"
          size={isCollapsed ? 'icon' : 'default'}
        >
          <Settings className="h-4 w-4" />
          {!isCollapsed && 'Settings'}
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start"
          size={isCollapsed ? 'icon' : 'default'}
        >
          <HelpCircle className="h-4 w-4" />
          {!isCollapsed && 'Help'}
        </Button>
      </div>
    </div>
  )
}
