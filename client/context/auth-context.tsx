'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import {
  loginUser,
  registerUser,
  getCurrentUser,
} from '@/lib/api/auth'

interface AuthContextType {
  user: any
  loading: boolean

  login: (
    email: string,
    password: string
  ) => Promise<void>

  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>

  logout: () => void
}

const AuthContext =
  createContext<AuthContextType | null>(null)

export function AuthProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadUser() {
      try {
        const token =
          localStorage.getItem('token')

        if (!token) {
          setLoading(false)
          return
        }

        const userData = await getCurrentUser()

        setUser(userData)
      } catch (error) {
        localStorage.removeItem('token')
      } finally {
        setLoading(false)
      }
    }

    loadUser()
  }, [])

  async function login(
    email: string,
    password: string
  ) {
    const data = await loginUser({
      email,
      password,
    })

    localStorage.setItem(
      'token',
      data.token
    )

    localStorage.setItem(
      'user',
      JSON.stringify(data.user)
    )

    setUser(data.user)
  }

  async function register(
    name: string,
    email: string,
    password: string
  ) {
    const data = await registerUser({
      name,
      email,
      password,
    })

    localStorage.setItem(
      'token',
      data.token
    )

    setUser(data.user)
  }

  function logout() {
    localStorage.removeItem('token')

    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider'
    )
  }

  return context
}