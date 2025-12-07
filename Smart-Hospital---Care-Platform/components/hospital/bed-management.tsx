"use client"

import { useEffect, useMemo, useState } from "react"
import api from "@/lib/api-client"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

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

function BedManagement() {
  const [beds, setBeds] = useState<Bed[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filterType, setFilterType] = useState<BedType | "All">("All")
  const [filterStatus, setFilterStatus] = useState<"all" | "free" | "occupied">("all")

  useEffect(() => {
    async function fetchBeds() {
      try {
        setLoading(true)
        setError(null)

        const res = await api.get<Bed[]>("/api/beds")
        setBeds(res.data)

        console.log("Beds fetched from API:", res.data.length)
      } catch (err) {
        console.error("Failed to load beds", err)
        setError("Failed to load beds from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchBeds()

    // Optional auto-refresh every minute
    const interval = setInterval(fetchBeds, 60000)
    return () => clearInterval(interval)
  }, [])

  const stats = useMemo(() => {
    const total = beds.length
    const occupied = beds.filter((b) => b.is_occupied).length
    const free = total - occupied

    const byType: Record<BedType, { total: number; occupied: number }> = {
      General: { total: 0, occupied: 0 },
      ICU: { total: 0, occupied: 0 },
      Emergency: { total: 0, occupied: 0 },
      Private: { total: 0, occupied: 0 },
    }

    for (const bed of beds) {
      const t = bed.bed_type as BedType
      byType[t].total += 1
      if (bed.is_occupied) byType[t].occupied += 1
    }

    return { total, occupied, free, byType }
  }, [beds])

  const filteredBeds = useMemo(() => {
    return beds.filter((bed) => {
      if (filterType !== "All" && bed.bed_type !== filterType) return false
      if (filterStatus === "free" && bed.is_occupied) return false
      if (filterStatus === "occupied" && !bed.is_occupied) return false
      return true
    })
  }, [beds, filterType, filterStatus])

  const getOccupancyColor = (occupied: number, total: number) => {
    if (total === 0) return "text-muted-foreground"
    const rate = (occupied / total) * 100
    if (rate >= 95) return "text-destructive"
    if (rate >= 85) return "text-chart-4"
    if (rate >= 70) return "text-chart-2"
    return "text-chart-1"
  }

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Bed Management</CardTitle>
          <CardDescription>Loading bed capacity and occupancy…</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Fetching beds from server…</p>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Bed Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-destructive mb-4">{error}</p>
          <Button
            variant="outline"
            className="bg-transparent"
            onClick={() => window.location.reload()}
          >
            Retry
          </Button>
        </CardContent>
      </Card>
    )
  }

  const typeOrder: BedType[] = ["General", "ICU", "Emergency", "Private"]

  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle className="font-serif">Bed Management</CardTitle>
          <CardDescription>Live view of bed occupancy and availability</CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="text-xs">
            Total: {stats.total}
          </Badge>
          <Badge variant="outline" className="text-xs">
            Occupied: {stats.occupied}
          </Badge>
          <Badge variant="outline" className="text-xs">
            Free: {stats.free}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Type breakdown */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {typeOrder.map((t) => {
            const info = stats.byType[t]
            const free = info.total - info.occupied
            return (
              <div
                key={t}
                className="border border-border rounded-lg p-3 text-xs flex flex-col gap-1"
              >
                <div className="flex items-center justify-between">
                  <p className="font-medium text-foreground">{t} Beds</p>
                  <p
                    className={`font-semibold ${getOccupancyColor(info.occupied, info.total)}`}
                  >
                    {info.total > 0
                      ? `${Math.round((info.occupied / info.total) * 100)}%`
                      : "—"}
                  </p>
                </div>
                <p className="text-muted-foreground">
                  Occupied: {info.occupied} · Free: {free}
                </p>
              </div>
            )
          })}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Type</span>
            <Select
              value={filterType}
              onValueChange={(v) => setFilterType(v as BedType | "All")}
            >
              <SelectTrigger className="h-8 w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="General">General</SelectItem>
                <SelectItem value="ICU">ICU</SelectItem>
                <SelectItem value="Emergency">Emergency</SelectItem>
                <SelectItem value="Private">Private</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Status</span>
            <Select
              value={filterStatus}
              onValueChange={(v) => setFilterStatus(v as "all" | "free" | "occupied")}
            >
              <SelectTrigger className="h-8 w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All beds</SelectItem>
                <SelectItem value="free">Free only</SelectItem>
                <SelectItem value="occupied">Occupied only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Bed list */}
        <div className="border border-border rounded-lg divide-y divide-border text-xs">
          <div className="grid grid-cols-6 gap-2 px-3 py-2 font-medium text-muted-foreground">
            <div>Bed No.</div>
            <div>Type</div>
            <div>Ward / Floor</div>
            <div>Status</div>
            <div>Patient</div>
            <div>Timeline</div>
          </div>
          {filteredBeds.length === 0 ? (
            <div className="px-3 py-4 text-muted-foreground">
              No beds match the selected filters.
            </div>
          ) : (
            filteredBeds.map((bed) => {
              const statusLabel = bed.is_occupied ? "Occupied" : "Free"
              const statusVariant = bed.is_occupied ? "destructive" : "outline"

              return (
                <div
                  key={bed.id}
                  className="grid grid-cols-6 gap-2 px-3 py-2 items-center"
                >
                  <div className="font-semibold text-foreground">{bed.bed_number}</div>
                  <div className="text-muted-foreground">{bed.bed_type}</div>
                  <div className="text-muted-foreground">
                    {bed.ward ?? "-"} / {bed.floor ?? "-"}
                  </div>
                  <div>
                    <Badge variant={statusVariant} className="text-[11px]">
                      {statusLabel}
                    </Badge>
                  </div>
                  <div className="text-muted-foreground">
                    {bed.patient_id ? bed.patient_id.slice(0, 8) + "..." : "—"}
                  </div>
                  <div className="text-muted-foreground">
                    {bed.admission_date && (
                      <span>
                        From {new Date(bed.admission_date).toLocaleDateString()}
                      </span>
                    )}
                    {bed.expected_discharge_date && (
                      <span>
                        {" "}
                        · To{" "}
                        {new Date(bed.expected_discharge_date).toLocaleDateString()}
                      </span>
                    )}
                    {!bed.admission_date && !bed.expected_discharge_date && "—"}
                  </div>
                </div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// named + default exports so existing imports keep working
export { BedManagement }
export default BedManagement
