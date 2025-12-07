"use client"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { Header } from "@/components/layout/header"
import HospitalStats from "@/components/hospital/hospital-stats"
import OpdQueueBoard from "@/components/hospital/opd-queue-board"
import BedManagement from "@/components/hospital/bed-management"
import AdmissionsManagement from "@/components/hospital/admissions-management"
import InventoryManagement from "@/components/hospital/inventory-management"
import EmergencyManagement from "@/components/hospital/emergency-management"
import LaboratoryManagement from "@/components/hospital/laboratory-management"
import PharmacyManagement from "@/components/hospital/pharmacy-management"
import StaffManagement from "@/components/hospital/staff-management"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function HospitalAdminPage() {
  return (
    <ProtectedRoute requiredRoles={["hospital_admin"]}>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-serif font-black text-foreground mb-2">
              Hospital Administration Dashboard
            </h1>
            <p className="text-muted-foreground">
              Comprehensive overview of hospital operations, patient flow, and resource management
            </p>
          </div>

          <div className="mb-8">
            <HospitalStats />
          </div>

          <Tabs defaultValue="opd-queue" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 lg:w-auto lg:grid-cols-8">
              <TabsTrigger value="opd-queue">OPD Queue</TabsTrigger>
              <TabsTrigger value="bed-management">Bed Management</TabsTrigger>
              <TabsTrigger value="admissions">Admissions</TabsTrigger>
              <TabsTrigger value="inventory">Inventory</TabsTrigger>
              <TabsTrigger value="emergency">Emergency</TabsTrigger>
              <TabsTrigger value="laboratory">Laboratory</TabsTrigger>
              <TabsTrigger value="pharmacy">Pharmacy</TabsTrigger>
              <TabsTrigger value="staff">Staff & Equipment</TabsTrigger>
            </TabsList>

            <TabsContent value="opd-queue" className="space-y-6">
              <OpdQueueBoard />
            </TabsContent>
            <TabsContent value="bed-management" className="space-y-6">
              <BedManagement />
            </TabsContent>
            <TabsContent value="admissions" className="space-y-6">
              <AdmissionsManagement />
            </TabsContent>
            <TabsContent value="inventory" className="space-y-6">
              <InventoryManagement />
            </TabsContent>
            <TabsContent value="emergency" className="space-y-6">
              <EmergencyManagement />
            </TabsContent>
            <TabsContent value="laboratory" className="space-y-6">
              <LaboratoryManagement />
            </TabsContent>
            <TabsContent value="pharmacy" className="space-y-6">
              <PharmacyManagement />
            </TabsContent>
            <TabsContent value="staff" className="space-y-6">
              <StaffManagement />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </ProtectedRoute>
  )
}
