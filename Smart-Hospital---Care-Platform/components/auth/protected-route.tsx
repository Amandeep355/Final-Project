"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import type { User } from "@/lib/auth"

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRoles?: User["role"][]
  redirectTo?: string
  allowedRoles?: string[]; 
}

export function ProtectedRoute({ children, requiredRoles = [], redirectTo = "/login" }: ProtectedRouteProps) {
  const { isAuthenticated, user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        router.push(redirectTo)
        return
      }

      if (requiredRoles.length > 0 && user && !requiredRoles.includes(user.role)) {
        // Redirect to appropriate dashboard if user doesn't have required role
        router.push("/unauthorized")
        return
      }
    }
  }, [isAuthenticated, user, isLoading, requiredRoles, redirectTo, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  if (requiredRoles.length > 0 && user && !requiredRoles.includes(user.role)) {
    return null
  }

  return <>{children}</>
}
