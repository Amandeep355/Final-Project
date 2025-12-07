"use client"

import { useEffect, useMemo, useState } from "react"
import api from "@/lib/api-client"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type BedType = "General" | "ICU" | "Emergency" | "Private"

type Bed = {
  id: string
  hospital_id: string
  bed_number: string
  bed_type: BedType
  ward: string | null
  floor: number | null
  is_occupied: boolean | null
  patient_id: string | null
  admission_date: string | null
  expected_discharge_date: string | null
  created_at: string
}

type Hospital = {
  id: string
  name: string
  address: string
  phone: string
  email: string | null
  license_number: string
  total_beds: number
  icu_beds: number
  emergency_beds: number
  max_opd_capacity: number
  is_active: boolean | null
  created_at: string
  updated_at: string
}

type UrgencyLevel = "Low" | "Medium" | "High" | "Critical"
type TransferStatus = "Requested" | "Approved" | "In Transit" | "Completed" | "Cancelled"

type EmergencyTransfer = {
  id: string
  from_hospital_id: string
  to_hospital_id: string
  patient_id: string
  transfer_reason: string
  urgency_level: UrgencyLevel
  status: TransferStatus
  requested_by: string
  approved_by: string | null
  transfer_date: string | null
  completion_date: string | null
  notes: string | null
  created_at: string
}

function getRate(numerator: number, denominator: number): number {
  if (!denominator || denominator <= 0) return 0
  return Math.round((numerator / denominator) * 100)
}

function getColorClass(rate: number) {
  if (rate >= 95) return "text-destructive"
  if (rate >= 85) return "text-chart-4"
  if (rate >= 70) return "text-chart-2"
  return "text-chart-1"
}

function EmergencyManagement() {
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [beds, setBeds] = useState<Bed[]>([])
  const [transfers, setTransfers] = useState<EmergencyTransfer[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        const [hRes, bRes, tRes] = await Promise.all([
          api.get<Hospital[]>("/api/hospitals"),
          api.get<Bed[]>("/api/beds"),
          api.get<EmergencyTransfer[]>("/api/emergency-transfers"),
        ])

        setHospitals(hRes.data)
        setBeds(bRes.data)
        setTransfers(tRes.data)

        console.log("EmergencyManagement: hospitals", hRes.data.length)
        console.log("EmergencyManagement: beds", bRes.data.length)
        console.log("EmergencyManagement: transfers", tRes.data.length)
      } catch (err) {
        console.error("Failed to load emergency management data", err)
        setError("Failed to load emergency management data from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    const interval = setInterval(fetchData, 60000)
    return () => clearInterval(interval)
  }, [])

  const view = useMemo(() => {
    if (!hospitals.length) return null

    // For now, treat first hospital as "current"
    const hospital = hospitals[0]

    const hospitalBeds = beds.filter((b) => b.hospital_id === hospital.id)
    const emergencyBeds = hospitalBeds.filter((b) => b.bed_type === "Emergency")

    const totalEmergencyBeds = emergencyBeds.length
    const occupiedEmergencyBeds = emergencyBeds.filter((b) => b.is_occupied).length
    const availableEmergencyBeds = totalEmergencyBeds - occupiedEmergencyBeds
    const emergencyOccupancyRate = getRate(occupiedEmergencyBeds, totalEmergencyBeds)

    // Transfers where this hospital is either origin or destination
    const relatedTransfers = transfers.filter(
      (t) => t.from_hospital_id === hospital.id || t.to_hospital_id === hospital.id,
    )

    const todayStr = new Date().toISOString().slice(0, 10)

    let openTransfers = 0
    let criticalOpen = 0
    let inTransit = 0
    let completedToday = 0

    const recent = [...relatedTransfers].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )

    for (const t of relatedTransfers) {
      const isOpen =
        t.status === "Requested" ||
        t.status === "Approved" ||
        t.status === "In Transit"

      if (isOpen) openTransfers += 1
      if (isOpen && t.urgency_level === "Critical") criticalOpen += 1
      if (t.status === "In Transit") inTransit += 1

      if (t.status === "Completed" && t.completion_date?.slice(0, 10) === todayStr) {
        completedToday += 1
      }
    }

    return {
      hospital,
      totalEmergencyBeds,
      occupiedEmergencyBeds,
      availableEmergencyBeds,
      emergencyOccupancyRate,
      emergencyBeds,
      relatedTransfers,
      openTransfers,
      criticalOpen,
      inTransit,
      completedToday,
      recentTransfers: recent.slice(0, 10),
    }
  }, [hospitals, beds, transfers])

  const getStatusVariant = (status: TransferStatus) => {
    switch (status) {
      case "Requested":
        return "outline"
      case "Approved":
        return "secondary"
      case "In Transit":
        return "default"
      case "Completed":
        return "secondary"
      case "Cancelled":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getUrgencyVariant = (urgency: UrgencyLevel) => {
    switch (urgency) {
      case "Low":
        return "outline"
      case "Medium":
        return "secondary"
      case "High":
        return "default"
      case "Critical":
        return "destructive"
      default:
        return "outline"
    }
  }

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Emergency Management</CardTitle>
          <CardDescription>Loading emergency capacity and routing…</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Fetching emergency beds and transfer data from server…
          </p>
        </CardContent>
      </Card>
    )
  }

  if (error || !view) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Emergency Management</CardTitle>
        </CardHeader>
        <CardContent>
          {error ? (
            <p className="text-destructive mb-2">{error}</p>
          ) : (
            <p className="text-muted-foreground mb-2">
              No emergency data available yet.
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            Make sure hospitals, beds and emergency_transfers have data.
          </p>
        </CardContent>
      </Card>
    )
  }

  const {
    hospital,
    totalEmergencyBeds,
    occupiedEmergencyBeds,
    availableEmergencyBeds,
    emergencyOccupancyRate,
    emergencyBeds,
    openTransfers,
    criticalOpen,
    inTransit,
    completedToday,
    recentTransfers,
  } = view

  const emergencyColor = getColorClass(emergencyOccupancyRate)

  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle className="font-serif">Emergency Management</CardTitle>
          <CardDescription>
            Live emergency bed capacity and transfer activity for {hospital.name}
          </CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Badge variant="outline">
            Emergency beds: {totalEmergencyBeds}
          </Badge>
          <Badge variant="outline">
            Available: {availableEmergencyBeds}
          </Badge>
          <Badge variant="outline">
            Occupied: {occupiedEmergencyBeds}
          </Badge>
          <Badge variant="outline">
            Open transfers: {openTransfers}
          </Badge>
          <Badge variant="outline">
            Critical open: {criticalOpen}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 text-xs">
        {/* Capacity summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="border border-border rounded-lg p-3">
            <p className="font-medium text-foreground">Emergency bed occupancy</p>
            <p className={`text-xl font-bold ${emergencyColor}`}>
              {emergencyOccupancyRate}%
            </p>
            <p className="text-muted-foreground">
              {occupiedEmergencyBeds}/{totalEmergencyBeds} beds occupied
            </p>
          </div>
          <div className="border border-border rounded-lg p-3">
            <p className="font-medium text-foreground">Transfers in progress</p>
            <p className="text-xl font-bold text-foreground">{openTransfers}</p>
            <p className="text-muted-foreground">
              {inTransit} currently in transit
            </p>
          </div>
          <div className="border border-border rounded-lg p-3">
            <p className="font-medium text-foreground">Completed today</p>
            <p className="text-xl font-bold text-foreground">{completedToday}</p>
            <p className="text-muted-foreground">
              Critical open: {criticalOpen}
            </p>
          </div>
        </div>

        {/* Emergency bed list */}
        <div className="border border-border rounded-lg divide-y divide-border">
          <div className="px-3 py-2 font-medium text-muted-foreground flex items-center justify-between">
            <span>Emergency beds</span>
            <span className="text-[11px]">
              Showing {emergencyBeds.length} beds for this hospital
            </span>
          </div>
          {emergencyBeds.length === 0 ? (
            <div className="px-3 py-3 text-muted-foreground">
              No emergency beds found for this hospital.
            </div>
          ) : (
            emergencyBeds.map((b) => (
              <div
                key={b.id}
                className="grid grid-cols-5 gap-2 px-3 py-2 items-center text-xs"
              >
                <div className="text-foreground">
                  Bed {b.bed_number}
                </div>
                <div className="text-muted-foreground">
                  Ward: {b.ward ?? "—"}
                </div>
                <div className="text-muted-foreground">
                  Floor: {b.floor ?? "—"}
                </div>
                <div className="text-muted-foreground">
                  Patient: {b.patient_id ? b.patient_id.slice(0, 8) + "…" : "Free"}
                </div>
                <div>
                  <Badge
                    variant={b.is_occupied ? "destructive" : "secondary"}
                    className="text-[11px]"
                  >
                    {b.is_occupied ? "Occupied" : "Available"}
                  </Badge>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Recent transfers */}
        <div className="border border-border rounded-lg divide-y divide-border">
          <div className="px-3 py-2 font-medium text-muted-foreground flex items-center justify-between">
            <span>Recent emergency transfers</span>
            <span className="text-[11px]">
              Showing last {recentTransfers.length} transfers involving this hospital
            </span>
          </div>
          {recentTransfers.length === 0 ? (
            <div className="px-3 py-3 text-muted-foreground">
              No emergency transfers recorded for this hospital.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-6 gap-2 px-3 py-2 font-medium text-muted-foreground text-[11px] border-t border-border">
                <div>Direction</div>
                <div>Urgency</div>
                <div>Status</div>
                <div>Patient</div>
                <div>Reason</div>
                <div>Requested at</div>
              </div>
              {recentTransfers.map((t) => {
                const direction =
                  t.from_hospital_id === hospital.id ? "Outgoing" : "Incoming"

                return (
                  <div
                    key={t.id}
                    className="grid grid-cols-6 gap-2 px-3 py-2 items-center text-[11px]"
                  >
                    <div className="text-foreground">{direction}</div>
                    <div>
                      <Badge
                        variant={getUrgencyVariant(t.urgency_level)}
                        className="text-[10px]"
                      >
                        {t.urgency_level}
                      </Badge>
                    </div>
                    <div>
                      <Badge
                        variant={getStatusVariant(t.status)}
                        className="text-[10px]"
                      >
                        {t.status}
                      </Badge>
                    </div>
                    <div className="text-muted-foreground">
                      {t.patient_id.slice(0, 8)}…
                    </div>
                    <div className="text-muted-foreground truncate" title={t.transfer_reason}>
                      {t.transfer_reason}
                    </div>
                    <div className="text-muted-foreground">
                      {new Date(t.created_at).toLocaleString()}
                    </div>
                  </div>
                )
              })}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// named + default exports so existing imports keep working

export default EmergencyManagement
