"use client"

import { useEffect, useMemo, useState } from "react"
import api from "@/lib/api-client"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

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

type Hospital = {
  id: string
  name: string
}

function EmergencyTransfers() {
  const [transfers, setTransfers] = useState<EmergencyTransfer[]>([])
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        const [transferRes, hospitalRes] = await Promise.all([
          api.get<EmergencyTransfer[]>("/api/emergency-transfers"),
          api.get<Hospital[]>("/api/hospitals"),
        ])

        setTransfers(transferRes.data)
        setHospitals(hospitalRes.data)

        console.log("Emergency transfers from API:", transferRes.data.length)
      } catch (err) {
        console.error("Failed to load emergency transfers", err)
        setError("Failed to load emergency transfers from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    const interval = setInterval(fetchData, 60000)
    return () => clearInterval(interval)
  }, [])

  const hospitalNameById = useMemo(() => {
    const map = new Map<string, string>()
    for (const h of hospitals) {
      map.set(h.id, h.name)
    }
    return map
  }, [hospitals])

  const stats = useMemo(() => {
    const total = transfers.length

    const byStatus: Record<TransferStatus, number> = {
      Requested: 0,
      Approved: 0,
      "In Transit": 0,
      Completed: 0,
      Cancelled: 0,
    }

    const byUrgency: Record<UrgencyLevel, number> = {
      Low: 0,
      Medium: 0,
      High: 0,
      Critical: 0,
    }

    for (const t of transfers) {
      byStatus[t.status] += 1
      byUrgency[t.urgency_level] += 1
    }

    const recent = [...transfers].sort((a, b) => {
      const da = new Date(a.created_at).getTime()
      const db = new Date(b.created_at).getTime()
      return db - da
    }).slice(0, 10)

    return { total, byStatus, byUrgency, recent }
  }, [transfers])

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

  const getHospitalName = (id: string) => {
    return hospitalNameById.get(id) ?? id.slice(0, 8) + "…"
  }

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Emergency Transfers</CardTitle>
          <CardDescription>
            Loading city-wide emergency routing activity…
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Fetching transfer data from server…</p>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Emergency Transfers</CardTitle>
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

  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle className="font-serif">Emergency Transfers</CardTitle>
          <CardDescription>
            Inter-hospital transfers by urgency and status
          </CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Badge variant="outline">Total: {stats.total}</Badge>
          <Badge variant="outline">Requested: {stats.byStatus.Requested}</Badge>
          <Badge variant="outline">In Transit: {stats.byStatus["In Transit"]}</Badge>
          <Badge variant="outline">Completed: {stats.byStatus.Completed}</Badge>
          <Badge variant="outline">Critical: {stats.byUrgency.Critical}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 text-xs">
        {/* Urgency breakdown */}
        <div className="grid grid-cols-4 gap-3">
          {(["Low", "Medium", "High", "Critical"] as UrgencyLevel[]).map((u) => (
            <div
              key={u}
              className="border border-border rounded-lg p-3 flex flex-col gap-1"
            >
              <div className="flex items-center justify-between">
                <p className="font-medium text-foreground">{u} urgency</p>
                <Badge variant={getUrgencyVariant(u)} className="text-[11px]">
                  {stats.byUrgency[u]}
                </Badge>
              </div>
              <p className="text-muted-foreground">
                Transfers at {u.toLowerCase()} priority
              </p>
            </div>
          ))}
        </div>

        {/* Recent transfers list */}
        <div className="border border-border rounded-lg divide-y divide-border">
          <div className="grid grid-cols-7 gap-2 px-3 py-2 font-medium text-muted-foreground">
            <div>From</div>
            <div>To</div>
            <div>Patient</div>
            <div>Urgency</div>
            <div>Status</div>
            <div>Requested at</div>
            <div>Completed at</div>
          </div>
          {stats.recent.length === 0 ? (
            <div className="px-3 py-4 text-muted-foreground text-xs">
              No emergency transfers recorded.
            </div>
          ) : (
            stats.recent.map((t) => (
              <div
                key={t.id}
                className="grid grid-cols-7 gap-2 px-3 py-2 items-center text-xs"
              >
                <div className="text-foreground truncate" title={getHospitalName(t.from_hospital_id)}>
                  {getHospitalName(t.from_hospital_id)}
                </div>
                <div className="text-foreground truncate" title={getHospitalName(t.to_hospital_id)}>
                  {getHospitalName(t.to_hospital_id)}
                </div>
                <div className="text-muted-foreground">
                  {t.patient_id.slice(0, 8)}…
                </div>
                <div>
                  <Badge
                    variant={getUrgencyVariant(t.urgency_level)}
                    className="text-[11px]"
                  >
                    {t.urgency_level}
                  </Badge>
                </div>
                <div>
                  <Badge
                    variant={getStatusVariant(t.status)}
                    className="text-[11px]"
                  >
                    {t.status}
                  </Badge>
                </div>
                <div className="text-muted-foreground">
                  {new Date(t.created_at).toLocaleString()}
                </div>
                <div className="text-muted-foreground">
                  {t.completion_date
                    ? new Date(t.completion_date).toLocaleString()
                    : "—"}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// named + default exports so existing imports keep working
export { EmergencyTransfers }
export default EmergencyTransfers
