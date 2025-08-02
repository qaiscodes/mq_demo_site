"use client"

import type React from "react"

import { useState, useEffect, createContext, useContext } from "react"

interface User {
  id: string
  name: string
  email: string
  company?: string
  plan: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  signup: (name: string, email: string, password: string, company?: string) => Promise<boolean>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in on mount
    const savedUser = localStorage.getItem("mq_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock authentication - in real app, this would be an API call
    if (email && password.length >= 6) {
      const mockUser: User = {
        id: "user_" + Date.now(),
        name: email.split("@")[0],
        email,
        company: "Demo Company",
        plan: "Standard",
        avatar: `/placeholder.svg?height=40&width=40&text=${email.charAt(0).toUpperCase()}`,
      }

      setUser(mockUser)
      localStorage.setItem("mq_user", JSON.stringify(mockUser))
      setLoading(false)
      return true
    }

    setLoading(false)
    return false
  }

  const signup = async (name: string, email: string, password: string, company?: string): Promise<boolean> => {
    setLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock signup - in real app, this would be an API call
    if (name && email && password.length >= 6) {
      const mockUser: User = {
        id: "user_" + Date.now(),
        name,
        email,
        company: company || "Demo Company",
        plan: "Standard",
        avatar: `/placeholder.svg?height=40&width=40&text=${name.charAt(0).toUpperCase()}`,
      }

      setUser(mockUser)
      localStorage.setItem("mq_user", JSON.stringify(mockUser))
      setLoading(false)
      return true
    }

    setLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("mq_user")
  }

  return <AuthContext.Provider value={{ user, login, signup, logout, loading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
