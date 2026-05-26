'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import {
  Lock,
  Mail,
  Github,
  Chrome,
} from 'lucide-react'

import { useAuth } from '@/context/auth-context'

export function LoginCard() {
  const router = useRouter()

  const { login, register } = useAuth()

  const [isSignup, setIsSignup] =
    useState(false)

  const [name, setName] = useState('')

  const [email, setEmail] = useState('')

  const [password, setPassword] =
    useState('')

  const [error, setError] = useState('')

  const [isLoading, setIsLoading] =
    useState(false)

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault()

    try {
      setError('')
      setIsLoading(true)

      if (isSignup) {
        await register(
          name,
          email,
          password
        )
      } else {
        await login(email, password)
      }

      router.push('/dashboard')
    } catch (error: any) {
      setError(
        error?.response?.data?.message ||
          'Authentication failed'
      )
    } finally {
      setIsLoading(false)
    }
  }

  function handleOAuth(provider: string) {
    alert(
      `${provider} OAuth simulation coming soon`
    )
  }

  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
        {/* Header */}
        <div className="mb-8 space-y-2">
          <div className="mb-4 inline-block rounded-xl bg-primary p-3">
            <Lock className="h-6 w-6 text-primary-foreground" />
          </div>

          <h1 className="text-2xl font-bold text-foreground">
            {isSignup
              ? 'Create Account'
              : 'Welcome Back'}
          </h1>

          <p className="text-sm text-muted-foreground">
            {isSignup
              ? 'Create your collaborative workspace'
              : 'Sign in to your secure workspace'}
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-500">
            {error}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          {isSignup && (
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Full Name
              </label>

              <Input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                required
              />
            </div>
          )}

          {/* Email */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="pl-10"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Password
            </label>

            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                className="pl-10"
                required
              />
            </div>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
            size="lg"
          >
            {isLoading
              ? isSignup
                ? 'Creating Account...'
                : 'Signing In...'
              : isSignup
              ? 'Create Account'
              : 'Sign In'}
          </Button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="flex-1 border-t border-border" />

          <span className="text-xs text-muted-foreground">
            OR CONTINUE WITH
          </span>

          <div className="flex-1 border-t border-border" />
        </div>

        {/* OAuth */}
        <div className="space-y-3">
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() =>
              handleOAuth('Google')
            }
          >
            <Chrome className="mr-2 h-4 w-4" />
            Google
          </Button>

          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() =>
              handleOAuth('GitHub')
            }
          >
            <Github className="mr-2 h-4 w-4" />
            GitHub
          </Button>
        </div>

        {/* Toggle */}
        <p className="mt-6 text-center text-sm text-muted-foreground">
          {isSignup
            ? 'Already have an account?'
            : "Don't have an account?"}{' '}

          <button
            type="button"
            onClick={() =>
              setIsSignup(!isSignup)
            }
            className="text-primary hover:underline"
          >
            {isSignup
              ? 'Sign In'
              : 'Sign Up'}
          </button>
        </p>
      </div>

      {/* Security */}
      <div className="mt-6 rounded-lg border border-border/50 bg-secondary/30 p-4">
        <p className="text-xs text-muted-foreground">
          Your workspace is encrypted and secure.
          Only invited collaborators can access
          your documents.
        </p>
      </div>
    </div>
  )
}