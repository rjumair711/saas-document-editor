'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Search,
  Bell,
  LogOut,
  User,
  Settings,
  ChevronDown,
} from 'lucide-react'
import { mockUsers } from '@/lib/mock-data'

export function Navbar() {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const currentUser = mockUsers[0]

  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="flex items-center justify-between gap-4 px-6 py-3">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search documents..."
            className="pl-10"
            autoComplete="off"
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-destructive" />
          </Button>

          {/* Workspace Selector */}
          <Button
            variant="ghost"
            className="hidden gap-2 sm:inline-flex"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
          >
            <span className="text-sm font-medium">{currentUser.name}</span>
            <ChevronDown className="h-4 w-4" />
          </Button>

          {/* Profile Avatar */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              {currentUser.name.charAt(0)}
            </Button>

            {/* Profile Dropdown */}
            {isProfileOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-border bg-white shadow-2xl z-50 overflow-hidden">
                <div className="border-b border-border px-4 py-3">
                  <p className="text-sm font-medium text-foreground">
                    {currentUser.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {currentUser.email}
                  </p>
                </div>

                <div className="p-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2"
                    size="sm"
                  >
                    <User className="h-4 w-4" />
                    Profile
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2"
                    size="sm"
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </Button>
                  <div className="my-1 border-t border-border" />
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2 text-destructive hover:text-destructive"
                    size="sm"
                    onClick={() => (window.location.href = '/auth/login')}
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
