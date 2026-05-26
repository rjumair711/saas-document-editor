import { LoginCard } from '@/components/auth/login-card'

export const metadata = {
  title: 'Sign In - DocFlow',
  description: 'Sign in to your collaborative document editor',
}

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-secondary px-4 py-12">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo and branding */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <div className="rounded-lg bg-gradient-to-br from-primary to-accent p-2">
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold">DocFlow</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Real-time collaborative editor for teams
          </p>
        </div>

        {/* Login Card */}
        <LoginCard />

        {/* Footer */}
        <p className="text-xs text-muted-foreground text-center mt-4">
          By signing in, you agree to our{' '}
          <a href="#" className="hover:text-foreground hover:underline">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="hover:text-foreground hover:underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </main>
  )
}
