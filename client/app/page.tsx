'use client'

import { useEffect } from 'react'

export default function Page() {
  useEffect(() => {
    // Redirect to login page
    window.location.href = '/auth/login'
  }, [])

  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <p className="text-muted-foreground">Redirecting...</p>
      </div>
    </main>
  )
}
