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

type LabCategory = "Blood" | "Urine" | "Imaging" | "Pathology" | "Microbiology"
type LabStatus = "Pending" | "In Progress" | "Completed" | "Reviewed"
type LabPriority = "Urgent" | "High" | "Normal" | "Low"

type LaboratoryTest = {
  id: string
  hospital_id: string
  patient_id: string
  ordered_by_doctor_id: string | null
  test_type: string
  category: LabCategory
  status: LabStatus
  priority: LabPriority
  ordered_date: string
  completed_date: string | null
  results: string | null
  normal_range: string | null
  created_at: string
}

function formatDate(value: string | null) {
  if (!value) return "—"
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString()
}

function LaboratoryManagement() {
  const [tests, setTests] = useState<LaboratoryTest[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<LabCategory | "All">("All")
  const [statusFilter, setStatusFilter] = useState<LabStatus | "All">("All")
  const [priorityFilter, setPriorityFilter] = useState<LabPriority | "All">("All")

  useEffect(() => {
    async function fetchTests() {
      try {
        setLoading(true)
        setError(null)

        const res = await api.get<LaboratoryTest[]>("/api/laboratory-tests")
        setTests(res.data)

        console.log("Laboratory tests fetched from API:", res.data.length)
      } catch (err) {
        console.error("Failed to load laboratory tests", err)
        setError("Failed to load laboratory tests from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchTests()

    // auto-refresh every minute
    const interval = setInterval(fetchTests, 60000)
    return () => clearInterval(interval)
  }, [])

  const stats = useMemo(() => {
    const total = tests.length
    const byStatus: Record<LabStatus, number> = {
      Pending: 0,
      "In Progress": 0,
      Completed: 0,
      Reviewed: 0,
    }
    const byPriority: Record<LabPriority, number> = {
      Urgent: 0,
      High: 0,
      Normal: 0,
      Low: 0,
    }

    for (const t of tests) {
      byStatus[t.status] += 1
      byPriority[t.priority] += 1
    }

    return { total, byStatus, byPriority }
  }, [tests])

  const filteredTests = useMemo(() => {
    return tests.filter((t) => {
      if (categoryFilter !== "All" && t.category !== categoryFilter) return false
      if (statusFilter !== "All" && t.status !== statusFilter) return false
      if (priorityFilter !== "All" && t.priority !== priorityFilter) return false
      return true
    })
  }, [tests, categoryFilter, statusFilter, priorityFilter])

  const getStatusVariant = (status: LabStatus) => {
    switch (status) {
      case "Pending":
        return "outline"
      case "In Progress":
        return "default"
      case "Completed":
        return "secondary"
      case "Reviewed":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getPriorityBadgeVariant = (priority: LabPriority) => {
    switch (priority) {
      case "Urgent":
        return "destructive"
      case "High":
        return "default"
      case "Normal":
        return "secondary"
      case "Low":
        return "outline"
      default:
        return "outline"
    }
  }

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Laboratory Management</CardTitle>
          <CardDescription>Loading lab test workload…</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Fetching laboratory tests from server…</p>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Laboratory Management</CardTitle>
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
          <CardTitle className="font-serif">Laboratory Management</CardTitle>
          <CardDescription>Track pending, in-progress and completed lab tests</CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="text-xs">
            Total: {stats.total}
          </Badge>
          <Badge variant="outline" className="text-xs">
            Pending: {stats.byStatus.Pending}
          </Badge>
          <Badge variant="outline" className="text-xs">
            In Progress: {stats.byStatus["In Progress"]}
          </Badge>
          <Badge variant="outline" className="text-xs">
            Completed: {stats.byStatus.Completed}
          </Badge>
          <Badge variant="outline" className="text-xs">
            Reviewed: {stats.byStatus.Reviewed}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Category</span>
            <Select
              value={categoryFilter}
              onValueChange={(v) => setCategoryFilter(v as LabCategory | "All")}
            >
              <SelectTrigger className="h-8 w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All categories</SelectItem>
                <SelectItem value="Blood">Blood</SelectItem>
                <SelectItem value="Urine">Urine</SelectItem>
                <SelectItem value="Imaging">Imaging</SelectItem>
                <SelectItem value="Pathology">Pathology</SelectItem>
                <SelectItem value="Microbiology">Microbiology</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Status</span>
            <Select
              value={statusFilter}
              onValueChange={(v) => setStatusFilter(v as LabStatus | "All")}
            >
              <SelectTrigger className="h-8 w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All statuses</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Reviewed">Reviewed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Priority</span>
            <Select
              value={priorityFilter}
              onValueChange={(v) => setPriorityFilter(v as LabPriority | "All")}
            >
              <SelectTrigger className="h-8 w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All priorities</SelectItem>
                <SelectItem value="Urgent">Urgent</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Normal">Normal</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="border border-border rounded-lg divide-y divide-border text-xs">
          <div className="grid grid-cols-8 gap-2 px-3 py-2 font-medium text-muted-foreground">
            <div>Test</div>
            <div>Category</div>
            <div>Priority</div>
            <div>Status</div>
            <div>Patient</div>
            <div>Doctor</div>
            <div>Ordered</div>
            <div>Completed</div>
          </div>
          {filteredTests.length === 0 ? (
            <div className="px-3 py-4 text-muted-foreground">
              No lab tests match the selected filters.
            </div>
          ) : (
            filteredTests.map((t) => (
              <div
                key={t.id}
                className="grid grid-cols-8 gap-2 px-3 py-2 items-center"
              >
                <div className="text-foreground">{t.test_type}</div>
                <div className="text-muted-foreground">{t.category}</div>
                <div>
                  <Badge
                    variant={getPriorityBadgeVariant(t.priority)}
                    className="text-[11px]"
                  >
                    {t.priority}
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
                  {t.patient_id.slice(0, 8)}…
                </div>
                <div className="text-muted-foreground">
                  {t.ordered_by_doctor_id
                    ? t.ordered_by_doctor_id.slice(0, 8) + "…"
                    : "—"}
                </div>
                <div className="text-muted-foreground">
                  {formatDate(t.ordered_date)}
                </div>
                <div className="text-muted-foreground">
                  {formatDate(t.completed_date)}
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
export { LaboratoryManagement }
export default LaboratoryManagement
