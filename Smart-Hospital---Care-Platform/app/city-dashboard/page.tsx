import { ProtectedRoute } from "@/components/auth/protected-route"
import { Header } from "@/components/layout/header"
import { CityOverview } from "@/components/city/city-overview"
import { HospitalNetwork } from "@/components/city/hospital-network"
import { EmergencyTransfers } from "@/components/city/emergency-transfers"
import { AnalyticsDashboard } from "@/components/city/analytics-dashboard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function CityDashboardPage() {
  return (
    <ProtectedRoute requiredRoles={["city_authority"]}>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-serif font-black text-foreground mb-2">City Health Authority Dashboard</h1>
            <p className="text-muted-foreground">
              City-wide healthcare monitoring, emergency coordination, and predictive analytics
            </p>
          </div>

          {/* City Overview */}
          <div className="mb-8">
            <CityOverview />
          </div>

          {/* Main Dashboard Tabs */}
          <Tabs defaultValue="hospital-network" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 lg:w-auto lg:grid-cols-3">
              <TabsTrigger value="hospital-network">Hospital Network</TabsTrigger>
              <TabsTrigger value="emergency-transfers">Emergency Transfers</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="hospital-network" className="space-y-6">
              <HospitalNetwork />
            </TabsContent>

            <TabsContent value="emergency-transfers" className="space-y-6">
              <EmergencyTransfers />
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <AnalyticsDashboard />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </ProtectedRoute>
  )
}
