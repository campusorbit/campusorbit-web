'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { loginAPI, getCurrentUser } from '@/lib/api'

export type UserRole = 'admin' | 'teacher' | 'student' | 'parent' | 'finance_officer' | 'employee'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  department?: string
  phone?: string
  join_date?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  switchRole: (role: UserRole) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Demo accounts for role-switching (matches seeded backend data)
const DEMO_ACCOUNTS: Record<UserRole, { email: string; password: string }> = {
  admin: { email: 'admin@campusorbit.edu', password: 'admin123' },
  teacher: { email: 'teacher@campusorbit.edu', password: 'admin123' },
  student: { email: 'student@campusorbit.edu', password: 'admin123' },
  parent: { email: 'parent@campusorbit.edu', password: 'admin123' },
  finance_officer: { email: 'finance@campusorbit.edu', password: 'admin123' },
  employee: { email: 'employee@campusorbit.edu', password: 'admin123' },
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // On mount, check if we have a valid token and load user
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('access_token')
      if (token) {
        try {
          const userData = await getCurrentUser()
          setUser(userData)
        } catch {
          // Token expired or invalid
          localStorage.removeItem('access_token')
          localStorage.removeItem('refresh_token')
          // Auto-login as admin for demo
          await autoLogin()
        }
      } else {
        // No token, auto-login as admin for demo
        await autoLogin()
      }
      setIsLoading(false)
    }

    const autoLogin = async () => {
      try {
        await loginAPI('admin@campusorbit.edu', 'admin123')
        const userData = await getCurrentUser()
        setUser(userData)
      } catch {
        // Backend not running, set null
        setUser(null)
      }
    }

    loadUser()
  }, [])

  const login = async (email: string, password: string) => {
    await loginAPI(email, password)
    const userData = await getCurrentUser()
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    setUser(null)
  }

  const switchRole = async (role: UserRole) => {
    const account = DEMO_ACCOUNTS[role]
    if (account) {
      try {
        await loginAPI(account.email, account.password)
        const userData = await getCurrentUser()
        setUser(userData)
      } catch {
        console.error('Failed to switch role')
      }
    }
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
