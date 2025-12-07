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

function HospitalStats() {
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [stats, setStats] = useState<CityHospitalStat[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        const [hRes, sRes] = await Promise.all([
          api.get<Hospital[]>("/api/hospitals"),
          api.get<CityHospitalStat[]>("/api/city-hospital-stats"),
        ])

        setHospitals(hRes.data)
        setStats(sRes.data)

        console.log("HospitalStats: hospitals", hRes.data.length)
        console.log("HospitalStats: stats", sRes.data.length)
      } catch (err) {
        console.error("Failed to load hospital stats", err)
        setError("Failed to load hospital stats from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    const interval = setInterval(fetchData, 60000)
    return () => clearInterval(interval)
  }, [])

  const today = useMemo(() => {
    const d = new Date()
    // YYYY-MM-DD
    const yyyy = d.getFullYear()
    const mm = String(d.getMonth() + 1).padStart(2, "0")
    const dd = String(d.getDate()).padStart(2, "0")
    return `${yyyy}-${mm}-${dd}`
  }, [])

  const view = useMemo(() => {
    if (hospitals.length === 0) return null

    // For now: take the first hospital as "current"
    const hospital = hospitals[0]

    // Prefer today’s stats; if none, take latest for that hospital
    const statsForHospital = stats.filter((s) => s.hospital_id === hospital.id)

    let stat: CityHospitalStat | null = null

    const todayEntry = statsForHospital.find((s) => s.stat_date === today)
    if (todayEntry) {
      stat = todayEntry
    } else if (statsForHospital.length > 0) {
      stat =
        [...statsForHospital].sort(
          (a, b) => new Date(b.stat_date).getTime() - new Date(a.stat_date).getTime(),
        )[0]
    }

    if (!stat) {
      return {
        hospital,
        stat: null as CityHospitalStat | null,
      }
    }

    const bedOccupancy =
      stat.total_beds > 0
        ? Math.round((stat.occupied_beds / stat.total_beds) * 100)
        : 0

    const icuOccupancy =
      stat.icu_beds > 0
        ? Math.round((stat.occupied_icu_beds / stat.icu_beds) * 100)
        : 0

    const erOccupancy =
      stat.emergency_beds > 0
        ? Math.round((stat.occupied_emergency_beds / stat.emergency_beds) * 100)
        : 0

    const opdUtilization =
      hospital.max_opd_capacity > 0
        ? Math.round((stat.opd_appointments / hospital.max_opd_capacity) * 100)
        : 0

    return {
      hospital,
      stat,
      bedOccupancy,
      icuOccupancy,
      erOccupancy,
      opdUtilization,
    }
  }, [hospitals, stats, today])

  const getOccupancyColor = (rate: number) => {
    if (rate >= 95) return "text-destructive"
    if (rate >= 85) return "text-chart-4"
    if (rate >= 70) return "text-chart-2"
    return "text-chart-1"
  }

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Hospital Overview</CardTitle>
          <CardDescription>Loading capacity and OPD statistics…</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Fetching hospital stats from server…</p>
        </CardContent>
      </Card>
    )
  }

  if (error || !view) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Hospital Overview</CardTitle>
        </CardHeader>
        <CardContent>
          {error ? (
            <p className="text-destructive mb-2">{error}</p>
          ) : (
            <p className="text-muted-foreground mb-2">
              No hospitals found in the system.
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            Make sure hospital and city_hospital_stats data are present.
          </p>
        </CardContent>
      </Card>
    )
  }

  const { hospital, stat } = view

  if (!stat) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">{hospital.name}</CardTitle>
          <CardDescription>
            No city-level stats found yet for this hospital.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Base capacity: {hospital.total_beds} beds, {hospital.icu_beds} ICU,{" "}
            {hospital.emergency_beds} emergency, max OPD capacity{" "}
            {hospital.max_opd_capacity} per day.
          </p>
        </CardContent>
      </Card>
    )
  }

  const { bedOccupancy, icuOccupancy, erOccupancy, opdUtilization } = view

  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle className="font-serif">{hospital.name}</CardTitle>
          <CardDescription>
            City-reported capacity and OPD performance for{" "}
            {new Date(stat.stat_date).toLocaleDateString()}
          </CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Badge variant="outline">Total beds: {stat.total_beds}</Badge>
          <Badge variant="outline">ICU beds: {stat.icu_beds}</Badge>
          <Badge variant="outline">ER beds: {stat.emergency_beds}</Badge>
          <Badge variant="outline">OPD cap: {hospital.max_opd_capacity}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Capacity row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="border border-border rounded-lg p-3 text-xs">
            <p className="font-medium text-foreground">Bed occupancy</p>
            <p className={`text-xl font-bold ${getOccupancyColor(bedOccupancy ?? 0)}`}>
              {bedOccupancy}%
            </p>
            <p className="text-muted-foreground">
              {stat.occupied_beds}/{stat.total_beds} occupied
            </p>
          </div>

          <div className="border border-border rounded-lg p-3 text-xs">
            <p className="font-medium text-foreground">ICU occupancy</p>
            <p className={`text-xl font-bold ${getOccupancyColor(icuOccupancy ?? 0)}`}>
              {icuOccupancy}%
            </p>
            <p className="text-muted-foreground">
              {stat.occupied_icu_beds}/{stat.icu_beds} occupied
            </p>
          </div>

          <div className="border border-border rounded-lg p-3 text-xs">
            <p className="font-medium text-foreground">ER occupancy</p>
            <p className={`text-xl font-bold ${getOccupancyColor(erOccupancy ?? 0)}`}>
              {erOccupancy}%
            </p>
            <p className="text-muted-foreground">
              {stat.occupied_emergency_beds}/{stat.emergency_beds} occupied
            </p>
          </div>

          <div className="border border-border rounded-lg p-3 text-xs">
            <p className="font-medium text-foreground">OPD utilization</p>
            <p className={`text-xl font-bold ${getOccupancyColor(opdUtilization ?? 0)}`}>
              {opdUtilization}%
            </p>
            <p className="text-muted-foreground">
              {stat.opd_appointments}/{hospital.max_opd_capacity} appointments
            </p>
          </div>
        </div>

        {/* OPD details */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
          <div className="border border-border rounded-lg p-3">
            <p className="font-medium text-foreground">OPD throughput</p>
            <p className="text-lg font-bold text-foreground">
              {stat.opd_completed}
            </p>
            <p className="text-muted-foreground">
              completed out of {stat.opd_appointments} scheduled
            </p>
          </div>
          <div className="border border-border rounded-lg p-3">
            <p className="font-medium text-foreground">Average wait time</p>
            <p className="text-lg font-bold text-foreground">
              {stat.average_wait_time != null ? `${stat.average_wait_time} min` : "—"}
            </p>
            <p className="text-muted-foreground">across all OPD patients</p>
          </div>
          <div className="border border-border rounded-lg p-3">
            <p className="font-medium text-foreground">License & status</p>
            <p className="text-sm text-muted-foreground">
              License: {hospital.license_number}
            </p>
            <p className="text-sm text-muted-foreground">
              Active: {hospital.is_active ? "Yes" : "No"}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// named + default exports so existing imports keep working
export { HospitalStats }
export default HospitalStats
