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

type AggregatedCityView = {
  totalHospitals: number
  activeHospitals: number
  totalBeds: number
  occupiedBeds: number
  totalIcuBeds: number
  occupiedIcuBeds: number
  totalErBeds: number
  occupiedErBeds: number
  totalOpdAppointments: number
  totalOpdCompleted: number
  averageWaitTime: number | null
}

function getTodayISO() {
  const d = new Date()
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const dd = String(d.getDate()).padStart(2, "0")
  return `${yyyy}-${mm}-${dd}`
}

function getRate(numerator: number, denominator: number): number {
  if (denominator <= 0) return 0
  return Math.round((numerator / denominator) * 100)
}

function getColorClass(rate: number) {
  if (rate >= 95) return "text-destructive"
  if (rate >= 85) return "text-chart-4"
  if (rate >= 70) return "text-chart-2"
  return "text-chart-1"
}

function AnalyticsDashboard() {
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [stats, setStats] = useState<CityHospitalStat[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [selectedDate, setSelectedDate] = useState<string | "latest">(getTodayISO())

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

        console.log("AnalyticsDashboard: hospitals", hRes.data.length)
        console.log("AnalyticsDashboard: stats", sRes.data.length)
      } catch (err) {
        console.error("Failed to load city analytics", err)
        setError("Failed to load city analytics data from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    const interval = setInterval(fetchData, 60000)
    return () => clearInterval(interval)
  }, [])

  // Collect available dates from stats
  const availableDates = useMemo(() => {
    const dateSet = new Set<string>()
    for (const s of stats) {
      dateSet.add(s.stat_date)
    }
    return Array.from(dateSet).sort((a, b) => new Date(b).getTime() - new Date(a).getTime())
  }, [stats])

  // Decide which date we’re actually using
  const effectiveDate = useMemo(() => {
    if (!availableDates.length) return null

    if (selectedDate === "latest") {
      return availableDates[0]
    }

    if (availableDates.includes(selectedDate)) {
      return selectedDate
    }

    // fallback to latest
    return availableDates[0]
  }, [availableDates, selectedDate])

  const hospitalById = useMemo(() => {
    const map = new Map<string, Hospital>()
    for (const h of hospitals) {
      map.set(h.id, h)
    }
    return map
  }, [hospitals])

  const aggregated: AggregatedCityView | null = useMemo(() => {
    if (!effectiveDate) return null

    const dayStats = stats.filter((s) => s.stat_date === effectiveDate)
    if (!dayStats.length) return null

    const hospitalsPresent = new Set<string>()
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
      hospitalsPresent.add(s.hospital_id)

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

    const totalHospitals = hospitalsPresent.size
    const activeHospitals = Array.from(hospitalsPresent).filter((id) => {
      const h = hospitalById.get(id)
      return !h || h.is_active !== false
    }).length

    return {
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
    }
  }, [effectiveDate, stats, hospitalById])

  const perHospital = useMemo(() => {
    if (!effectiveDate) return []

    const dayStats = stats.filter((s) => s.stat_date === effectiveDate)

    return dayStats.map((s) => {
      const hospital = hospitalById.get(s.hospital_id)
      const name = hospital ? hospital.name : `Hospital ${s.hospital_id.slice(0, 8)}…`
      const bedRate = getRate(s.occupied_beds, s.total_beds)
      const icuRate = getRate(s.occupied_icu_beds, s.icu_beds)
      const erRate = getRate(s.occupied_emergency_beds, s.emergency_beds)
      const opdCompletionRate = getRate(s.opd_completed, s.opd_appointments)

      return {
        hospitalId: s.hospital_id,
        name,
        stat: s,
        bedRate,
        icuRate,
        erRate,
        opdCompletionRate,
      }
    })
  }, [effectiveDate, stats, hospitalById])

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">City Analytics</CardTitle>
          <CardDescription>Loading city-wide hospital statistics…</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Fetching analytics data from server…</p>
        </CardContent>
      </Card>
    )
  }

  if (error || !aggregated || !effectiveDate) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">City Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          {error ? (
            <p className="text-destructive mb-2">{error}</p>
          ) : (
            <p className="text-muted-foreground mb-2">
              No analytics data available yet.
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            Make sure city_hospital_stats has data for at least one date.
          </p>
        </CardContent>
      </Card>
    )
  }

  const bedRate = getRate(aggregated.occupiedBeds, aggregated.totalBeds)
  const icuRate = getRate(aggregated.occupiedIcuBeds, aggregated.totalIcuBeds)
  const erRate = getRate(aggregated.occupiedErBeds, aggregated.totalErBeds)
  const opdCompletionRate = getRate(
    aggregated.totalOpdCompleted,
    aggregated.totalOpdAppointments,
  )

  const occupancyColor = getColorClass(bedRate)
  const icuColor = getColorClass(icuRate)
  const erColor = getColorClass(erRate)

  return (
    <div className="space-y-6">
      {/* Top summary */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle className="font-serif">City Analytics Overview</CardTitle>
            <CardDescription>
              Capacity, load and OPD performance across the hospital network for{" "}
              {new Date(effectiveDate).toLocaleDateString()}
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Badge variant="outline">
              Hospitals: {aggregated.activeHospitals}/{aggregated.totalHospitals}
            </Badge>
            <Badge variant="outline">
              Total beds: {aggregated.totalBeds}
            </Badge>
            <Badge variant="outline">
              ICU beds: {aggregated.totalIcuBeds}
            </Badge>
            <Badge variant="outline">
              ER beds: {aggregated.totalErBeds}
            </Badge>
            <Badge variant="outline">
              OPD appointments: {aggregated.totalOpdAppointments}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Date info + wait time */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-muted-foreground">
                Data snapshot date:
              </span>
              <Badge variant="outline">
                {effectiveDate} (selected)
              </Badge>
              {availableDates.length > 1 && (
                <span className="text-muted-foreground">
                  {availableDates.length} dates available in dataset
                </span>
              )}
            </div>
            <div>
              <p className="text-muted-foreground">
                Avg OPD wait time:{" "}
                <span className="font-semibold text-foreground">
                  {aggregated.averageWaitTime != null
                    ? `${aggregated.averageWaitTime} min`
                    : "N/A"}
                </span>
              </p>
            </div>
          </div>

          {/* Capacity row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div className="border border-border rounded-lg p-3">
              <p className="font-medium text-foreground">Bed occupancy</p>
              <p className={`text-xl font-bold ${occupancyColor}`}>{bedRate}%</p>
              <p className="text-muted-foreground">
                {aggregated.occupiedBeds}/{aggregated.totalBeds} occupied
              </p>
            </div>
            <div className="border border-border rounded-lg p-3">
              <p className="font-medium text-foreground">ICU occupancy</p>
              <p className={`text-xl font-bold ${icuColor}`}>{icuRate}%</p>
              <p className="text-muted-foreground">
                {aggregated.occupiedIcuBeds}/{aggregated.totalIcuBeds} occupied
              </p>
            </div>
            <div className="border border-border rounded-lg p-3">
              <p className="font-medium text-foreground">ER occupancy</p>
              <p className={`text-xl font-bold ${erColor}`}>{erRate}%</p>
              <p className="text-muted-foreground">
                {aggregated.occupiedErBeds}/{aggregated.totalErBeds} occupied
              </p>
            </div>
            <div className="border border-border rounded-lg p-3">
              <p className="font-medium text-foreground">OPD completion rate</p>
              <p className="text-xl font-bold text-foreground">
                {opdCompletionRate}%
              </p>
              <p className="text-muted-foreground">
                {aggregated.totalOpdCompleted}/{aggregated.totalOpdAppointments} completed
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Per-hospital breakdown */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Per-hospital breakdown</CardTitle>
          <CardDescription>
            Bed, ICU, ER and OPD performance for each hospital on{" "}
            {new Date(effectiveDate).toLocaleDateString()}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-xs">
          <div className="grid grid-cols-6 gap-2 px-3 py-2 font-medium text-muted-foreground border-b border-border">
            <div>Hospital</div>
            <div>Bed occ.</div>
            <div>ICU occ.</div>
            <div>ER occ.</div>
            <div>OPD</div>
            <div>Avg wait</div>
          </div>
          {perHospital.length === 0 ? (
            <p className="px-3 py-4 text-muted-foreground">
              No per-hospital stats available for this date.
            </p>
          ) : (
            perHospital.map(({ hospitalId, name, stat, bedRate, icuRate, erRate, opdCompletionRate }) => (
              <div
                key={hospitalId}
                className="grid grid-cols-6 gap-2 px-3 py-2 items-center border-b border-border/50"
              >
                <div className="text-foreground truncate" title={name}>
                  {name}
                </div>
                <div className={getColorClass(bedRate)}>
                  {bedRate}% ({stat.occupied_beds}/{stat.total_beds})
                </div>
                <div className={getColorClass(icuRate)}>
                  {icuRate}% ({stat.occupied_icu_beds}/{stat.icu_beds})
                </div>
                <div className={getColorClass(erRate)}>
                  {erRate}% ({stat.occupied_emergency_beds}/{stat.emergency_beds})
                </div>
                <div className="text-muted-foreground">
                  {opdCompletionRate}% ({stat.opd_completed}/{stat.opd_appointments})
                </div>
                <div className="text-muted-foreground">
                  {stat.average_wait_time != null
                    ? `${stat.average_wait_time} min`
                    : "—"}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}

// named + default exports
export { AnalyticsDashboard }
export default AnalyticsDashboard
