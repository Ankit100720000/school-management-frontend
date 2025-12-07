"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"

export type UserRole =
  | "admin"
  | "principal"
  | "accountant"
  | "teacher"
  | "clerk"
  | "librarian"
  | "transport_manager"
  | "hostel_warden"
  | "parent"
  | "student"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  hasPermission: (allowedRoles: UserRole[]) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users for demo
const mockUsers: Record<string, User & { password: string }> = {
  "admin@school.com": { id: "1", name: "John Admin", email: "admin@school.com", role: "admin", password: "admin123" },
  "principal@school.com": {
    id: "2",
    name: "Sarah Principal",
    email: "principal@school.com",
    role: "principal",
    password: "principal123",
  },
  "teacher@school.com": {
    id: "3",
    name: "Mike Teacher",
    email: "teacher@school.com",
    role: "teacher",
    password: "teacher123",
  },
  "student@school.com": {
    id: "4",
    name: "Emma Student",
    email: "student@school.com",
    role: "student",
    password: "student123",
  },
  "parent@school.com": {
    id: "5",
    name: "Robert Parent",
    email: "parent@school.com",
    role: "parent",
    password: "parent123",
  },
  "accountant@school.com": {
    id: "6",
    name: "Lisa Accountant",
    email: "accountant@school.com",
    role: "accountant",
    password: "accountant123",
  },
  "librarian@school.com": {
    id: "7",
    name: "Tom Librarian",
    email: "librarian@school.com",
    role: "librarian",
    password: "librarian123",
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    const mockUser = mockUsers[email]
    if (mockUser && mockUser.password === password) {
      const { password: _, ...userWithoutPassword } = mockUser
      setUser(userWithoutPassword)
      localStorage.setItem("user", JSON.stringify(userWithoutPassword))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
    router.push("/login")
  }

  const hasPermission = (allowedRoles: UserRole[]): boolean => {
    if (!user) return false
    return allowedRoles.includes(user.role)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, hasPermission }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
