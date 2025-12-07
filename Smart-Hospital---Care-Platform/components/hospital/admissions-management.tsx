"use client"

import { useEffect, useMemo, useState } from "react"
import api from "@/lib/api-client"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

type AdmissionStatus = "Active" | "Discharged" | "Transferred"
type AdmissionType = "Regular" | "Emergency" | "Surgery" | "ICU"

type Admission = {
  id: string
  hospital_id: string
  patient_id: string
  bed_id: string
  admitting_doctor_id: string
  admission_date: string
  discharge_date: string | null
  admission_type: AdmissionType
  diagnosis: string | null
  treatment_plan: string | null
  status: AdmissionStatus
  discharge_summary: string | null
  total_cost: string | null
  created_at: string
  updated_at: string
}

type Patient = {
  id: string
  patient_id: string
  first_name: string
  last_name: string
  date_of_birth: string
  gender: string | null
  phone: string
}

type Bed = {
  id: string
  hospital_id: string
  bed_number: string
  bed_type: string
  ward: string | null
  floor: number | null
  is_occupied: boolean | null
}

function formatDateTime(value: string | null) {
  if (!value) return "—"
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return `${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
}

function AdmissionsManagement() {
  const [admissions, setAdmissions] = useState<Admission[]>([])
  const [patients, setPatients] = useState<Patient[]>([])
  const [beds, setBeds] = useState<Bed[]>([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [statusFilter, setStatusFilter] = useState<AdmissionStatus | "All">("All")
  const [typeFilter, setTypeFilter] = useState<AdmissionType | "All">("All")

  // dialog + form state
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const [selectedPatientId, setSelectedPatientId] = useState("")
  const [selectedBedId, setSelectedBedId] = useState("")
  const [selectedType, setSelectedType] = useState<AdmissionType>("Regular")
  const [diagnosis, setDiagnosis] = useState("")
  const [treatmentPlan, setTreatmentPlan] = useState("")

  useEffect(() => {
    async function fetchAll() {
      try {
        setLoading(true)
        setError(null)

        const [admRes, patRes, bedRes] = await Promise.all([
          api.get<Admission[]>("/api/admissions"),
          api.get<Patient[]>("/api/patients"),
          api.get<Bed[]>("/api/beds"),
        ])

        setAdmissions(admRes.data)
        setPatients(patRes.data)
        setBeds(bedRes.data)

        console.log("Admissions fetched from API:", admRes.data.length)
      } catch (err) {
        console.error("Failed to load admissions", err)
        setError("Failed to load admissions from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchAll()

    const interval = setInterval(fetchAll, 60000)
    return () => clearInterval(interval)
  }, [])

  const stats = useMemo(() => {
    const total = admissions.length
    const byStatus: Record<AdmissionStatus, number> = {
      Active: 0,
      Discharged: 0,
      Transferred: 0,
    }
    for (const a of admissions) {
      byStatus[a.status] += 1
    }
    return { total, byStatus }
  }, [admissions])

  const filteredAdmissions = useMemo(() => {
    return admissions.filter((a) => {
      if (statusFilter !== "All" && a.status !== statusFilter) return false
      if (typeFilter !== "All" && a.admission_type !== typeFilter) return false
      return true
    })
  }, [admissions, statusFilter, typeFilter])

  const getStatusVariant = (status: AdmissionStatus) => {
    switch (status) {
      case "Active":
        return "default"
      case "Discharged":
        return "secondary"
      case "Transferred":
        return "outline"
      default:
        return "outline"
    }
  }

  async function handleCreateAdmission() {
    if (!selectedPatientId || !selectedBedId) {
      alert("Please select both patient and bed.")
      return
    }

    try {
      setIsSaving(true)

      // Contract: backend will derive hospital_id and admitting_doctor_id
      // from bed/hospital/doctor tables.
      const body = {
        patient_id: selectedPatientId,
        bed_id: selectedBedId,
        admission_type: selectedType,
        diagnosis: diagnosis || null,
        treatment_plan: treatmentPlan || null,
      }

      const res = await api.post<Admission>("/api/admissions", body)
      const created = res.data

      // add new admission at top
      setAdmissions((prev) => [created, ...prev])

      // reset + close
      setSelectedPatientId("")
      setSelectedBedId("")
      setSelectedType("Regular")
      setDiagnosis("")
      setTreatmentPlan("")
      setIsDialogOpen(false)

      console.log("New admission created:", created.id)
    } catch (err) {
      console.error("Failed to create admission", err)
      alert("Failed to create admission. Please check the server logs.")
    } finally {
      setIsSaving(false)
    }
  }

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Admissions Management</CardTitle>
          <CardDescription>Loading current and recent admissions…</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Fetching admissions from server…</p>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Admissions Management</CardTitle>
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

  // only show free (or unknown) beds for selection
  const availableBeds = beds.filter((b) => !b.is_occupied)

  return (
    <>
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle className="font-serif">Admissions Management</CardTitle>
            <CardDescription>Track active and recent admissions</CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-xs">
              Total: {stats.total}
            </Badge>
            <Badge variant="outline" className="text-xs">
              Active: {stats.byStatus.Active}
            </Badge>
            <Badge variant="outline" className="text-xs">
              Discharged: {stats.byStatus.Discharged}
            </Badge>
            <Badge variant="outline" className="text-xs">
              Transferred: {stats.byStatus.Transferred}
            </Badge>
            <Button size="sm" className="ml-2" onClick={() => setIsDialogOpen(true)}>
              New Admission
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Status</span>
              <Select
                value={statusFilter}
                onValueChange={(v) => setStatusFilter(v as AdmissionStatus | "All")}
              >
                <SelectTrigger className="h-8 w-[150px]">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Discharged">Discharged</SelectItem>
                  <SelectItem value="Transferred">Transferred</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Type</span>
              <Select
                value={typeFilter}
                onValueChange={(v) => setTypeFilter(v as AdmissionType | "All")}
              >
                <SelectTrigger className="h-8 w-[170px]">
                  <SelectValue placeholder="All types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All types</SelectItem>
                  <SelectItem value="Regular">Regular</SelectItem>
                  <SelectItem value="Emergency">Emergency</SelectItem>
                  <SelectItem value="Surgery">Surgery</SelectItem>
                  <SelectItem value="ICU">ICU</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* List */}
          <div className="border border-border rounded-lg divide-y divide-border text-xs">
            <div className="grid grid-cols-7 gap-2 px-3 py-2 font-medium text-muted-foreground">
              <div>Admission ID</div>
              <div>Patient</div>
              <div>Bed</div>
              <div>Type</div>
              <div>Status</div>
              <div>Admitted</div>
              <div>Discharged / Updated</div>
            </div>
            {filteredAdmissions.length === 0 ? (
              <div className="px-3 py-4 text-muted-foreground">
                No admissions match the selected filters.
              </div>
            ) : (
              filteredAdmissions.map((a) => (
                <div
                  key={a.id}
                  className="grid grid-cols-7 gap-2 px-3 py-2 items-center"
                >
                  <div className="font-mono text-[11px] truncate" title={a.id}>
                    {a.id}
                  </div>
                  <div className="text-muted-foreground">
                    {a.patient_id.slice(0, 8)}…
                  </div>
                  <div className="text-muted-foreground">
                    {a.bed_id.slice(0, 8)}…
                  </div>
                  <div className="text-muted-foreground">{a.admission_type}</div>
                  <div>
                    <Badge
                      variant={getStatusVariant(a.status)}
                      className="text-[11px]"
                    >
                      {a.status}
                    </Badge>
                  </div>
                  <div className="text-muted-foreground">
                    {formatDateTime(a.admission_date)}
                  </div>
                  <div className="text-muted-foreground">
                    {a.discharge_date
                      ? formatDateTime(a.discharge_date)
                      : formatDateTime(a.updated_at)}
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* New Admission Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New Admission</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="patient">Patient</Label>
                <Select
                  value={selectedPatientId}
                  onValueChange={setSelectedPatientId}
                >
                  <SelectTrigger id="patient">
                    <SelectValue placeholder="Select patient" />
                  </SelectTrigger>
                  <SelectContent>
                    {patients.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.first_name} {p.last_name} ({p.patient_id})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="bed">Bed</Label>
                <Select
                  value={selectedBedId}
                  onValueChange={setSelectedBedId}
                >
                  <SelectTrigger id="bed">
                    <SelectValue placeholder="Select bed" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableBeds.map((b) => (
                      <SelectItem key={b.id} value={b.id}>
                        {b.ward ? `${b.ward}-` : ""}
                        {b.bed_number} ({b.bed_type})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="type">Admission Type</Label>
                <Select
                  value={selectedType}
                  onValueChange={(v) => setSelectedType(v as AdmissionType)}
                >
                  <SelectTrigger id="type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Regular">Regular</SelectItem>
                    <SelectItem value="Emergency">Emergency</SelectItem>
                    <SelectItem value="Surgery">Surgery</SelectItem>
                    <SelectItem value="ICU">ICU</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="diagnosis">Diagnosis (optional)</Label>
              <Textarea
                id="diagnosis"
                rows={2}
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                placeholder="Enter initial diagnosis or reason for admission"
              />
            </div>

            <div>
              <Label htmlFor="plan">Treatment Plan (optional)</Label>
              <Textarea
                id="plan"
                rows={2}
                value={treatmentPlan}
                onChange={(e) => setTreatmentPlan(e.target.value)}
                placeholder="Planned treatment / notes"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button onClick={handleCreateAdmission} disabled={isSaving}>
              {isSaving ? "Saving..." : "Create Admission"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

// named + default exports so existing imports keep working
export { AdmissionsManagement }
export default AdmissionsManagement
