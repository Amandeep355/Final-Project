import { ProtectedRoute } from "@/components/auth/protected-route"
import { Header } from "@/components/layout/header"
import { PatientDashboard } from "@/components/patient/patient-dashboard"
import { AppointmentBooking } from "@/components/patient/appointment-booking"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function PatientPortalPage() {
  return (
    <ProtectedRoute requiredRoles={["patient"]}>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Tabs defaultValue="dashboard" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 lg:w-auto">
              <TabsTrigger value="dashboard">My Dashboard</TabsTrigger>
              <TabsTrigger value="book-appointment">Book Appointment</TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard">
              <PatientDashboard />
            </TabsContent>

            <TabsContent value="book-appointment">
              <AppointmentBooking />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </ProtectedRoute>
  )
}
