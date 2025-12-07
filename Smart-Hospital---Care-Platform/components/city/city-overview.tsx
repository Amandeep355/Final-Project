"use client"

import { useEffect, useMemo, useState } from "react"
import api from "@/lib/api-client"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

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

type CityHospitalStat = {
  id: string
  hospital_id: string
  stat_date: string
  total_beds: number
  occupied_beds: number
  icu_beds: number
  occupied_icu_beds: number
  emergency_beds: number
  occupied_emergency_beds: number
  opd_appointments: number
  opd_completed: number
  average_wait_time: number | null
  created_at: string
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

function CityOverview() {
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [stats, setStats] = useState<CityHospitalStat[]>([])
  const [transfers, setTransfers] = useState<EmergencyTransfer[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        const [hRes, sRes, tRes] = await Promise.all([
          api.get<Hospital[]>("/api/hospitals"),
          api.get<CityHospitalStat[]>("/api/city-hospital-stats"),
          api.get<EmergencyTransfer[]>("/api/emergency-transfers"),
        ])

        setHospitals(hRes.data)
        setStats(sRes.data)
        setTransfers(tRes.data)

        console.log("CityOverview: hospitals", hRes.data.length)
        console.log("CityOverview: stats", sRes.data.length)
        console.log("CityOverview: transfers", tRes.data.length)
      } catch (err) {
        console.error("Failed to load city overview data", err)
        setError("Failed to load city overview data from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    const interval = setInterval(fetchData, 60000)
    return () => clearInterval(interval)
  }, [])

  // Latest date present in city_hospital_stats
  const latestSnapshotDate = useMemo(() => {
    if (!stats.length) return null
    const dates = Array.from(new Set(stats.map((s) => s.stat_date)))
    dates.sort((a, b) => new Date(b).getTime() - new Date(a).getTime())
    return dates[0]
  }, [stats])

  const snapshot = useMemo(() => {
    if (!latestSnapshotDate) return null

    const dayStats = stats.filter((s) => s.stat_date === latestSnapshotDate)
    if (!dayStats.length) return null

    const hospitalsPresent = new Set(dayStats.map((s) => s.hospital_id))

    let totalBeds = 0
    let occupiedBeds = 0
    let totalIcuBeds = 0
    let occupiedIcuBeds = 0
    let totalErBeds = 0
    let occupiedErBeds = 0
    let totalOpdAppointments = 0
    let totalOpdCompleted = 0
    let waitSum = 0
    let waitCount = 0

    for (const s of dayStats) {
      totalBeds += s.total_beds
      occupiedBeds += s.occupied_beds
      totalIcuBeds += s.icu_beds
      occupiedIcuBeds += s.occupied_icu_beds
      totalErBeds += s.emergency_beds
      occupiedErBeds += s.occupied_emergency_beds
      totalOpdAppointments += s.opd_appointments
      totalOpdCompleted += s.opd_completed

      if (s.average_wait_time != null) {
        waitSum += s.average_wait_time
        waitCount += 1
      }
    }

    const averageWaitTime = waitCount > 0 ? Math.round(waitSum / waitCount) : null

    const activeHospitals = Array.from(hospitalsPresent).filter((id) => {
      const h = hospitals.find((x) => x.id === id)
      return !h || h.is_active !== false
    }).length

    const bedRate = getRate(occupiedBeds, totalBeds)
    const icuRate = getRate(occupiedIcuBeds, totalIcuBeds)
    const erRate = getRate(occupiedErBeds, totalErBeds)
    const opdCompletionRate = getRate(totalOpdCompleted, totalOpdAppointments)

    return {
      latestDate: latestSnapshotDate as string,
      totalHospitals: hospitalsPresent.size,
      activeHospitals,
      totalBeds,
      occupiedBeds,
      totalIcuBeds,
      occupiedIcuBeds,
      totalErBeds,
      occupiedErBeds,
      totalOpdAppointments,
      totalOpdCompleted,
      averageWaitTime,
      bedRate,
      icuRate,
      erRate,
      opdCompletionRate,
    }
  }, [latestSnapshotDate, stats, hospitals])

  const transferSnapshot = useMemo(() => {
    if (!transfers.length) {
      return {
        total: 0,
        open: 0,
        critical: 0,
        inTransit: 0,
        completedToday: 0,
      }
    }

    const todayStr = new Date().toISOString().slice(0, 10)

    let total = 0
    let open = 0
    let critical = 0
    let inTransit = 0
    let completedToday = 0

    for (const t of transfers) {
      total += 1

      if (t.status === "Requested" || t.status === "Approved" || t.status === "In Transit") {
        open += 1
      }

      if (t.urgency_level === "Critical") {
        critical += 1
      }

      if (t.status === "In Transit") {
        inTransit += 1
      }

      if (t.status === "Completed" && t.completion_date?.slice(0, 10) === todayStr) {
        completedToday += 1
      }
    }

    return { total, open, critical, inTransit, completedToday }
  }, [transfers])

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">City Health Overview</CardTitle>
          <CardDescription>Loading live status of the hospital network…</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Fetching city-wide data from server…</p>
        </CardContent>
      </Card>
    )
  }

  if (error || !snapshot) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">City Health Overview</CardTitle>
        </CardHeader>
        <CardContent>
          {error ? (
            <p className="text-destructive mb-2">{error}</p>
          ) : (
            <p className="text-muted-foreground mb-2">
              No city snapshot available yet.
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            Ensure hospitals, city_hospital_stats and emergency_transfers have data.
          </p>
        </CardContent>
      </Card>
    )
  }

  const {
    latestDate: snapshotDate,
    totalHospitals,
    activeHospitals,
    totalBeds,
    occupiedBeds,
    totalIcuBeds,
    occupiedIcuBeds,
    totalErBeds,
    occupiedErBeds,
    totalOpdAppointments,
    totalOpdCompleted,
    averageWaitTime,
    bedRate,
    icuRate,
    erRate,
    opdCompletionRate,
  } = snapshot

  const bedColor = getColorClass(bedRate)
  const icuColor = getColorClass(icuRate)
  const erColor = getColorClass(erRate)

  return (
    <div className="space-y-6">
      {/* Top headline card */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle className="font-serif">City Health Overview</CardTitle>
            <CardDescription>
              Live capacity and routing snapshot for{" "}
              {new Date(snapshotDate).toLocaleDateString()}
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Badge variant="outline">
              Hospitals in stats: {activeHospitals}/{totalHospitals}
            </Badge>
            <Badge variant="outline">Total beds: {totalBeds}</Badge>
            <Badge variant="outline">ICU beds: {totalIcuBeds}</Badge>
            <Badge variant="outline">ER beds: {totalErBeds}</Badge>
            <Badge variant="outline">OPD appts: {totalOpdAppointments}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="border border-border rounded-lg p-3">
              <p className="font-medium text-foreground">Bed occupancy</p>
              <p className={`text-xl font-bold ${bedColor}`}>{bedRate}%</p>
              <p className="text-muted-foreground">
                {occupiedBeds}/{totalBeds} beds occupied
              </p>
            </div>
            <div className="border border-border rounded-lg p-3">
              <p className="font-medium text-foreground">ICU occupancy</p>
              <p className={`text-xl font-bold ${icuColor}`}>{icuRate}%</p>
              <p className="text-muted-foreground">
                {occupiedIcuBeds}/{totalIcuBeds} ICU beds
              </p>
            </div>
            <div className="border border-border rounded-lg p-3">
              <p className="font-medium text-foreground">ER occupancy</p>
              <p className={`text-xl font-bold ${erColor}`}>{erRate}%</p>
              <p className="text-muted-foreground">
                {occupiedErBeds}/{totalErBeds} ER beds
              </p>
            </div>
            <div className="border border-border rounded-lg p-3">
              <p className="font-medium text-foreground">OPD completion</p>
              <p className="text-xl font-bold text-foreground">
                {opdCompletionRate}%
              </p>
              <p className="text-muted-foreground">
                {totalOpdCompleted}/{totalOpdAppointments} completed
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="border border-border rounded-lg p-3">
              <p className="font-medium text-foreground">Average OPD wait time</p>
              <p className="text-lg font-bold text-foreground">
                {averageWaitTime != null ? `${averageWaitTime} min` : "N/A"}
              </p>
              <p className="text-muted-foreground">
                Across all hospitals reporting this metric
              </p>
            </div>
            <div className="border border-border rounded-lg p-3">
              <p className="font-medium text-foreground">Emergency transfers today</p>
              <p className="text-lg font-bold text-foreground">
                {transferSnapshot.total}
              </p>
              <p className="text-muted-foreground">
                {transferSnapshot.completedToday} completed today
              </p>
            </div>
            <div className="border border-border rounded-lg p-3">
              <p className="font-medium text-foreground">Open critical routing</p>
              <p className="text-lg font-bold text-destructive">
                {transferSnapshot.critical}
              </p>
              <p className="text-muted-foreground">
                {transferSnapshot.open} open ({transferSnapshot.inTransit} in transit)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// named + default exports so existing imports keep working
export { CityOverview }
export default CityOverview
