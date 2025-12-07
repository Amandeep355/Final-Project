"use client"

import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation"

export function Header() {
  const { user, logout, isAuthenticated } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
    router.push("/login")
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "hospital_admin":
        return "bg-primary text-primary-foreground"
      case "doctor":
        return "bg-secondary text-secondary-foreground"
      case "nurse":
        return "bg-accent text-accent-foreground"
      case "patient":
        return "bg-chart-1 text-white"
      case "city_authority":
        return "bg-chart-4 text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case "hospital_admin":
        return "Hospital Admin"
      case "doctor":
        return "Doctor"
      case "nurse":
        return "Nurse"
      case "patient":
        return "Patient"
      case "city_authority":
        return "City Authority"
      default:
        return role
    }
  }

  if (!isAuthenticated || !user) {
    return null
  }

  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">H+</span>
            </div>
            <div>
              <h1 className="text-xl font-serif font-black text-foreground">Smart Hospital Platform</h1>
              {user.hospitalName && <p className="text-sm text-muted-foreground">{user.hospitalName}</p>}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Badge className={getRoleBadgeColor(user.role)}>{getRoleDisplayName(user.role)}</Badge>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium">
                      {user.firstName[0]}
                      {user.lastName[0]}
                    </span>
                  </div>
                  <span className="hidden md:inline">
                    {user.firstName} {user.lastName}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div>
                    <p className="font-medium">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push("/profile")}>Profile Settings</DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/")}>Dashboard Home</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  )
}
