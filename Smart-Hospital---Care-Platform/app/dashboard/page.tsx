import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">H+</span>
                </div>
                <div>
                  <h1 className="text-2xl font-serif font-black text-foreground">Smart Hospital-Edge Platform</h1>
                  <p className="text-sm text-muted-foreground">Comprehensive Healthcare Management System</p>
                </div>
              </Link>
            </div>
            <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
              v1.0 Beta
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-black text-foreground mb-4">Choose Your Dashboard</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Access role-specific dashboards designed for efficient healthcare management, real-time monitoring, and
            seamless patient care coordination.
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* Hospital Admin */}
          <Card className="hover:shadow-lg transition-shadow duration-200 border-border">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <CardTitle className="text-xl font-serif">Hospital Admin</CardTitle>
              <CardDescription>Manage OPD queues, bed allocation, admissions, and inventory</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Link href="/hospital-admin">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Access Dashboard
                </Button>
              </Link>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-2 h-2 bg-chart-1 rounded-full"></div>
                  OPD Queue Management
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                  Bed Availability Tracking
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-2 h-2 bg-chart-3 rounded-full"></div>
                  Inventory Management
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Doctor/Nurse */}
          <Card className="hover:shadow-lg transition-shadow duration-200 border-border">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-secondary-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <CardTitle className="text-xl font-serif">Doctor/Nurse</CardTitle>
              <CardDescription>View assigned patients and update treatment progress</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Link href="/medical-staff">
                <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                  Access Dashboard
                </Button>
              </Link>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-2 h-2 bg-chart-1 rounded-full"></div>
                  Patient Assignment
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                  Treatment Updates
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-2 h-2 bg-chart-3 rounded-full"></div>
                  Medical Records
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Patient/Family */}
          <Card className="hover:shadow-lg transition-shadow duration-200 border-border">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-accent-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <CardTitle className="text-xl font-serif">Patient/Family</CardTitle>
              <CardDescription>Book appointments, check queue status, and track admissions</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Link href="/patient-portal">
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Access Portal</Button>
              </Link>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-2 h-2 bg-chart-1 rounded-full"></div>
                  Appointment Booking
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                  Queue Tracking
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-2 h-2 bg-chart-3 rounded-full"></div>
                  Admission Status
                </div>
              </div>
            </CardContent>
          </Card>

          {/* City Health Authority */}
          <Card className="hover:shadow-lg transition-shadow duration-200 border-border">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-chart-4 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <CardTitle className="text-xl font-serif">City Health Authority</CardTitle>
              <CardDescription>Monitor city-wide capacity, analytics, and emergency routing</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Link href="/city-dashboard">
                <Button className="w-full bg-chart-4 hover:bg-chart-4/90 text-white">Access Dashboard</Button>
              </Link>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-2 h-2 bg-chart-1 rounded-full"></div>
                  City-wide Monitoring
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                  Emergency Routing
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-2 h-2 bg-chart-3 rounded-full"></div>
                  Analytics & Forecasting
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features Overview */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-serif font-black text-foreground mb-8">Platform Features</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-chart-1 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="text-lg font-serif font-bold text-foreground mb-2">Real-time Updates</h4>
              <p className="text-muted-foreground text-sm">
                Live queue status, bed availability, and instant notifications
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-chart-2 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h4 className="text-lg font-serif font-bold text-foreground mb-2">Secure & Compliant</h4>
              <p className="text-muted-foreground text-sm">
                HIPAA-compliant data handling with role-based access control
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-chart-3 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                  />
                </svg>
              </div>
              <h4 className="text-lg font-serif font-bold text-foreground mb-2">Advanced Analytics</h4>
              <p className="text-muted-foreground text-sm">
                Predictive insights, capacity planning, and performance metrics
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p className="text-sm">Smart Hospital-Edge Platform - Transforming Healthcare Management</p>
            <p className="text-xs mt-2">Built with Next.js, TailwindCSS, and modern web technologies</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
