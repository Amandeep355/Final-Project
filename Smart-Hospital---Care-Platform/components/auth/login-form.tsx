"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "@/contexts/auth-context"
import { authService } from "@/lib/auth"

interface LoginFormProps {
  title?: string
  description?: string
  redirectTo?: string
}

export function LoginForm({
  title = "Sign In",
  description = "Enter your credentials to access your dashboard",
  redirectTo,
}: LoginFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const result = await login(email, password)

      if (result.success) {
        // Redirect to appropriate dashboard or specified route
        const route = redirectTo || authService.getDashboardRoute()
        router.push(route)
      } else {
        setError(result.error || "Login failed")
      }
    } catch (err) {
      setError("An unexpected error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-serif">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        {/* Demo credentials */}
        <div className="mt-6 p-4 bg-muted rounded-lg">
          <h4 className="text-sm font-medium mb-2 text-foreground">Demo Credentials:</h4>
          <div className="text-xs space-y-1 text-slate-900">
            <div>
              <strong className="text-slate-900">Hospital Admin:</strong> admin@citygeneral.com / admin123
            </div>
            <div>
              <strong className="text-slate-900">Doctor:</strong> dr.johnson@citygeneral.com / doctor123
            </div>
            <div>
              <strong className="text-slate-900">Nurse:</strong> nurse.smith@citygeneral.com / nurse123
            </div>
            <div>
              <strong className="text-slate-900">Patient:</strong> john.patient@email.com / patient123
            </div>
            <div>
              <strong className="text-slate-900">City Authority:</strong> authority@metrocity.gov / city123
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
