"use client"

import { FormEvent, useEffect, useMemo, useState } from "react"
import {
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"

import { useAuth } from "@/contexts/auth-context"
import { Header } from "@/components/layout/header"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import api from "@/lib/api-client"

// ---------- Types ----------

type AdmissionStatus = "Active" | "Discharged" | "Transferred"
type AdmissionType = "Regular" | "Emergency" | "Surgery" | "ICU"

type Admission = {
  id: string
  hospital_id: string
  patient_id: string
  bed_id: string | null
  admitting_doctor_id: string | null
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
  patient_id: string | null
  first_name: string
  last_name: string
  date_of_birth: string | null
  gender: string | null
  phone: string
  email: string | null
  address: string | null
  created_at: string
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

type Doctor = {
  id: string
  user_id: string
  hospital_id: string
  department_id: string
  specialization: string
  license_number: string
  max_patients_per_day: number
  consultation_fee: string | null
  is_available: boolean | null
  created_at: string
}

type DashboardPatientStatus = "Critical" | "Stable" | "Improving"

type DashboardPatient = {
  admissionId: string
  doctorId: string | null
  id: string
  name: string
  age: number | null
  condition: string
  room: string
  status: DashboardPatientStatus
  lastUpdate: string
  vitals: {
    bp: string
    hr: string
    temp: string
  }
}

type VitalsPoint = {
  time: string
  systolic: number
  diastolic: number
  hr: number
  temp: number
}

type RecordRow = {
  id: string
  patientName: string
  admissionDate: string
  dischargeDate: string | null
  diagnosis: string | null
  status: AdmissionStatus
}

// ---------- Helpers ----------

function calculateAge(dob: string | null): number | null {
  if (!dob) return null
  const birth = new Date(dob)
  if (Number.isNaN(birth.getTime())) return null
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const m = today.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  return age
}

function mapDiagnosisToStatus(diagnosis: string | null): DashboardPatientStatus {
  if (!diagnosis) return "Stable"
  const d = diagnosis.toLowerCase()
  if (d.includes("icu") || d.includes("sepsis") || d.includes("stroke") || d.includes("failure"))
    return "Critical"
  if (d.includes("recovery") || d.includes("post") || d.includes("obs")) return "Improving"
  return "Stable"
}

function fakeVitals(tag: DashboardPatientStatus) {
  if (tag === "Critical") {
    return { bp: "170/110", hr: "98", temp: "99.5°F" }
  }
  if (tag === "Improving") {
    return { bp: "135/85", hr: "82", temp: "98.8°F" }
  }
  return { bp: "120/80", hr: "75", temp: "98.4°F" }
}

function safeTime(value: string | null): number {
  if (!value) return 0
  const t = new Date(value).getTime()
  return Number.isNaN(t) ? 0 : t
}

const getStatusColor = (status: DashboardPatientStatus) => {
  switch (status.toLowerCase()) {
    case "critical":
      return "bg-red-100 text-red-800 border border-red-200"
    case "stable":
      return "bg-green-100 text-green-800 border border-green-200"
    case "improving":
      return "bg-blue-100 text-blue-800 border border-blue-200"
    default:
      return "bg-gray-100 text-gray-800 border border-gray-200"
  }
}

function getDoctorDisplayName(doc: Doctor): string {
  // Example license: "DOC-ROHAN-001" -> "Dr. Rohan"
  if (doc.license_number?.startsWith("DOC-")) {
    const middle = doc.license_number
      .replace(/^DOC-/, "")
      .replace(/-\d+$/, "")
      .replace(/-/g, " ")
    const nice = middle.charAt(0).toUpperCase() + middle.slice(1).toLowerCase()
    return `Dr. ${nice}`
  }
  return `Dr. ${doc.license_number || "Unknown"}`
}

function parseBp(bp: string) {
  const [sStr, dStr] = bp.split("/")
  const systolic = Number.parseInt(sStr ?? "120", 10) || 120
  const diastolic = Number.parseInt(dStr ?? "80", 10) || 80
  return { systolic, diastolic }
}

// ---------- Vitals chart dialog ----------

type VitalsChartDialogProps = {
  patient: DashboardPatient | null
  onOpenChange: (open: boolean) => void
}

function VitalsChartDialog({ patient, onOpenChange }: VitalsChartDialogProps) {
  const open = !!patient

  const data: VitalsPoint[] = useMemo(() => {
    if (!patient) return []
    const { systolic, diastolic } = parseBp(patient.vitals.bp)
    const baseHr = Number.parseInt(patient.vitals.hr, 10) || 80
    const baseTemp = Number.parseFloat(patient.vitals.temp) || 98.6

    return Array.from({ length: 8 }).map((_, i) => {
      const hour = 6 + i * 2
      const label = `${hour.toString().padStart(2, "0")}:00`
      const factor = i - 3

      return {
        time: label,
        systolic: systolic + factor * (patient.status === "Critical" ? 3 : 2),
        diastolic: diastolic + factor * 2,
        hr: baseHr + factor * (patient.status === "Critical" ? 4 : 2),
        temp: Number((baseTemp + factor * 0.05).toFixed(2)),
      }
    })
  }, [patient])

  if (!patient) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Vital Signs Trend – {patient.name}</DialogTitle>
          <DialogDescription>
            Synthetic 16-hour trend generated from the latest vitals snapshot.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="text-xs text-muted-foreground">
            Baseline: BP {patient.vitals.bp}, HR {patient.vitals.hr} bpm, Temp {patient.vitals.temp}
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="systolic" name="Systolic" dot={false} />
                <Line type="monotone" dataKey="diastolic" name="Diastolic" dot={false} />
                <Line type="monotone" dataKey="hr" name="Heart rate" dot={false} />
                <Line type="monotone" dataKey="temp" name="Temperature" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            className="bg-transparent"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ---------- Add patient dialog ----------

type AddPatientDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  doctors: Doctor[]
  defaultDoctorId: string | ""
  onCreated: (payload: { patient: Patient; admission: Admission | null }) => void
}

function AddPatientDialog({
  open,
  onOpenChange,
  doctors,
  defaultDoctorId,
  onCreated,
}: AddPatientDialogProps) {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [dob, setDob] = useState("")
  const [phone, setPhone] = useState("")
  const [gender, setGender] = useState<string>("")
  const [diagnosis, setDiagnosis] = useState("")
  const [doctorId, setDoctorId] = useState<string | "">(defaultDoctorId)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setDoctorId(defaultDoctorId)
  }, [defaultDoctorId])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      if (!firstName.trim() || !lastName.trim() || !phone.trim()) {
        setError("First name, last name and phone are required.")
        setSubmitting(false)
        return
      }

      const patientRes = await api.post<Patient>("/api/patients", {
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        date_of_birth: dob || null,
        gender: gender || null,
        phone: phone.trim(),
        email: null,
        address: null,
      })

      const patient = patientRes.data

      let admission: Admission | null = null

      if (doctorId) {
        const doc = doctors.find((d) => d.id === doctorId) || doctors[0]
        if (doc) {
          const admRes = await api.post<Admission>("/api/admissions", {
            hospital_id: doc.hospital_id,
            patient_id: patient.id,
            bed_id: null,
            admitting_doctor_id: doc.id,
            admission_type: "Regular",
            diagnosis: diagnosis || "Under observation",
            treatment_plan: null,
          })
          admission = admRes.data
        }
      }

      onCreated({ patient, admission })
      setFirstName("")
      setLastName("")
      setDob("")
      setPhone("")
      setGender("")
      setDiagnosis("")
      onOpenChange(false)
    } catch (err: any) {
      console.error("Failed to create patient/admission", err)
      setError(err?.response?.data?.error ?? "Failed to create patient")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Patient</DialogTitle>
          <DialogDescription>Quickly register a patient and admit under a doctor.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="firstName">First name</Label>
              <Input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last name</Label>
              <Input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="dob">Date of birth</Label>
              <Input
                id="dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="gender">Gender</Label>
              <Select value={gender} onValueChange={setGender}>
                <SelectTrigger id="gender">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="doctor">Admitting doctor</Label>
            <Select
              value={doctorId || ""}
              onValueChange={(v) => setDoctorId(v as string)}
            >
              <SelectTrigger id="doctor">
                <SelectValue placeholder="Select doctor" />
              </SelectTrigger>
              <SelectContent>
                {doctors.map((doc) => (
                  <SelectItem key={doc.id} value={doc.id}>
                    {getDoctorDisplayName(doc)} ({doc.specialization})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="diagnosis">Initial diagnosis / notes</Label>
            <Input
              id="diagnosis"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder="Optional"
            />
          </div>

          {error && <p className="text-xs text-destructive">{error}</p>}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              className="bg-transparent"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitting || doctors.length === 0}>
              {submitting ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// ---------- Records dialog ----------

type RecordsDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  rows: RecordRow[]
}

function RecordsDialog({ open, onOpenChange, rows }: RecordsDialogProps) {
  const [search, setSearch] = useState("")

  const filtered = useMemo(() => {
    if (!search.trim()) return rows
    const s = search.toLowerCase()
    return rows.filter((r) =>
      `${r.patientName} ${r.diagnosis ?? ""} ${r.status}`.toLowerCase().includes(s),
    )
  }, [rows, search])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Patient Medical Records</DialogTitle>
          <DialogDescription>
            Overview of admissions, discharge status and primary diagnosis.
          </DialogDescription>
        </DialogHeader>

        <div className="mb-3 flex items-center gap-2">
          <Label htmlFor="records-search" className="text-xs text-muted-foreground">
            Search
          </Label>
          <Input
            id="records-search"
            className="h-8"
            placeholder="Search by patient name or diagnosis..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="ml-auto text-xs text-muted-foreground">
            Showing {filtered.length} record{filtered.length === 1 ? "" : "s"}
          </span>
        </div>

        <div className="border border-border rounded-lg divide-y divide-border text-xs max-h-[420px] overflow-y-auto">
          <div className="grid grid-cols-5 gap-2 px-3 py-2 font-medium text-muted-foreground bg-muted/40">
            <div>Patient</div>
            <div>Admitted</div>
            <div>Discharged</div>
            <div>Diagnosis</div>
            <div>Status</div>
          </div>

          {filtered.length === 0 ? (
            <div className="px-3 py-4 text-muted-foreground">
              No records match your search.
            </div>
          ) : (
            filtered.map((r) => (
              <div key={r.id} className="grid grid-cols-5 gap-2 px-3 py-2 items-center">
                <div className="text-foreground truncate">{r.patientName}</div>
                <div className="text-muted-foreground">
                  {new Date(r.admissionDate).toLocaleString()}
                </div>
                <div className="text-muted-foreground">
                  {r.dischargeDate ? new Date(r.dischargeDate).toLocaleString() : "—"}
                </div>
                <div className="text-muted-foreground truncate" title={r.diagnosis ?? ""}>
                  {r.diagnosis ?? "—"}
                </div>
                <div>
                  <Badge
                    variant={
                      r.status === "Active"
                        ? "default"
                        : r.status === "Discharged"
                        ? "secondary"
                        : "outline"
                    }
                    className="text-[11px]"
                  >
                    {r.status}
                  </Badge>
                </div>
              </div>
            ))
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            className="bg-transparent"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ---------- Main page ----------

export default function MedicalStaffPage() {
  const { user } = useAuth()

  const [admissions, setAdmissions] = useState<Admission[]>([])
  const [patients, setPatients] = useState<Patient[]>([])
  const [beds, setBeds] = useState<Bed[]>([])
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | "">("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showAddPatient, setShowAddPatient] = useState(false)
  const [chartPatient, setChartPatient] = useState<DashboardPatient | null>(null)
  const [showRecords, setShowRecords] = useState(false)

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        const [admRes, patRes, bedRes, docRes] = await Promise.all([
          api.get<Admission[]>("/api/admissions"),
          api.get<Patient[]>("/api/patients"),
          api.get<Bed[]>("/api/beds"),
          api.get<Doctor[]>("/api/doctors"),
        ])

        setAdmissions(admRes.data)
        setPatients(patRes.data)
        setBeds(bedRes.data)
        setDoctors(docRes.data)
      } catch (err) {
        console.error("Failed to load medical staff dashboard data", err)
        setError("Failed to load live patient data from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const assignedPatients: DashboardPatient[] = useMemo(() => {
    if (!admissions.length || !patients.length) return []

    const activeAdmissions = admissions.filter((a) => {
      if (a.status !== "Active") return false
      if (selectedDoctorId && a.admitting_doctor_id !== selectedDoctorId) return false
      return true
    })

    const latestByPatient = new Map<string, Admission>()

    for (const adm of activeAdmissions) {
      const existing = latestByPatient.get(adm.patient_id)
      if (!existing) {
        latestByPatient.set(adm.patient_id, adm)
        continue
      }
      if (safeTime(adm.admission_date) >= safeTime(existing.admission_date)) {
        latestByPatient.set(adm.patient_id, adm)
      }
    }

    const uniqueAdmissions = Array.from(latestByPatient.values()).slice(0, 20)

    return uniqueAdmissions.map((adm) => {
      const patient = patients.find((p) => p.id === adm.patient_id)
      const bed = beds.find((b) => b.id === adm.bed_id)

      const fullName = patient ? `${patient.first_name} ${patient.last_name}` : "Unknown patient"
      const age = patient ? calculateAge(patient.date_of_birth) : null
      const room = bed?.ward ? `${bed.ward}-${bed.bed_number}` : bed?.bed_number ?? "N/A"

      const condition = adm.diagnosis || "Under observation"
      const statusTag = mapDiagnosisToStatus(adm.diagnosis ?? null)
      const vitals = fakeVitals(statusTag)

      return {
        admissionId: adm.id,
        doctorId: adm.admitting_doctor_id,
        id: adm.id,
        name: fullName,
        age,
        condition,
        room,
        status: statusTag,
        lastUpdate: adm.admission_date,
        vitals,
      }
    })
  }, [admissions, patients, beds, selectedDoctorId])

  const todaySchedule = useMemo(
    () =>
      assignedPatients.map((p, index) => ({
        time: `${9 + index}:00`,
        patient: p.name,
        type: index === 0 ? "Morning Rounds" : index === 1 ? "Follow-up" : "Consultation",
        room: p.room,
      })),
    [assignedPatients],
  )

  const recordRows: RecordRow[] = useMemo(() => {
    if (!admissions.length || !patients.length) return []

    return admissions
      .filter((adm) =>
        selectedDoctorId ? adm.admitting_doctor_id === selectedDoctorId : true,
      )
      .sort((a, b) => safeTime(b.admission_date) - safeTime(a.admission_date))
      .map((adm) => {
        const patient = patients.find((p) => p.id === adm.patient_id)
        const patientName = patient
          ? `${patient.first_name} ${patient.last_name}`
          : "Unknown patient"

        return {
          id: adm.id,
          patientName,
          admissionDate: adm.admission_date,
          dischargeDate: adm.discharge_date,
          diagnosis: adm.diagnosis,
          status: adm.status,
        }
      })
  }, [admissions, patients, selectedDoctorId])

  const selectedDoctor =
    selectedDoctorId && doctors.length
      ? doctors.find((d) => d.id === selectedDoctorId) ?? null
      : null

  function handlePatientCreated(payload: { patient: Patient; admission: Admission | null }) {
    setPatients((prev) => [payload.patient, ...prev])
    if (payload.admission) {
      setAdmissions((prev) => [payload.admission as Admission, ...prev])
    }
  }

  function handleViewChart(p: DashboardPatient) {
    setChartPatient(p)
  }

  async function handleMarkTreated(p: DashboardPatient) {
    if (!p.admissionId) {
      setAdmissions((prev) => prev.filter((a) => a.id !== p.admissionId))
      return
    }

    try {
      await api.patch<Admission>(`/api/admissions/${p.admissionId}/status`, {
        status: "Discharged",
      })
      setAdmissions((prev) => prev.filter((a) => a.id !== p.admissionId))
    } catch (err) {
      console.error("Failed to update admission status", err)
      alert("Failed to update status on server.")
    }
  }

  // ---------- loading / error ----------

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["doctor", "nurse"]}>
        <div className="min-h-screen bg-background">
          <Header />
          <main className="container mx-auto px-4 py-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Medical Staff Dashboard</CardTitle>
                <CardDescription>Loading your patients and schedule…</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Fetching live data from the hospital API…</p>
              </CardContent>
            </Card>
          </main>
        </div>
      </ProtectedRoute>
    )
  }

  if (error) {
    return (
      <ProtectedRoute allowedRoles={["doctor", "nurse"]}>
        <div className="min-h-screen bg-background">
          <Header />
          <main className="container mx-auto px-4 py-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Medical Staff Dashboard</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-destructive mb-2">{error}</p>
                <p className="text-xs text-muted-foreground">
                  Make sure /api/admissions, /api/patients, /api/beds and /api/doctors are running and
                  returning data.
                </p>
              </CardContent>
            </Card>
          </main>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["doctor", "nurse"]}>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="container mx-auto px-4 py-8 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-serif font-black text-foreground mb-1">
                Medical Staff Dashboard
              </h1>
              <p className="text-muted-foreground text-sm">
                Viewing patients assigned to{" "}
                {selectedDoctor ? getDoctorDisplayName(selectedDoctor) : "all doctors"}{" "}
                <span className="block text-xs">
                  Logged in as {user?.firstName} {user?.lastName}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-sm">
                <span className="mr-2 text-muted-foreground">Doctor</span>
                <Select
                  value={selectedDoctorId || "all"}
                  onValueChange={(v) =>
                    setSelectedDoctorId(v === "all" ? "" : (v as string))
                  }
                >
                  <SelectTrigger className="w-[200px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All doctors</SelectItem>
                    {doctors.map((doc) => (
                      <SelectItem key={doc.id} value={doc.id}>
                        {getDoctorDisplayName(doc)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={() => setShowAddPatient(true)}>Add New Patient</Button>
            </div>
          </div>

          <AddPatientDialog
            open={showAddPatient}
            onOpenChange={setShowAddPatient}
            doctors={doctors}
            defaultDoctorId={selectedDoctorId || ""}
            onCreated={handlePatientCreated}
          />

          <VitalsChartDialog
            patient={chartPatient}
            onOpenChange={(open) => {
              if (!open) setChartPatient(null)
            }}
          />

          <RecordsDialog
            open={showRecords}
            onOpenChange={setShowRecords}
            rows={recordRows}
          />

          <Tabs defaultValue="patients" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="patients">My Patients</TabsTrigger>
              <TabsTrigger value="schedule">Today&apos;s Schedule</TabsTrigger>
              <TabsTrigger value="records">Medical Records</TabsTrigger>
            </TabsList>

            {/* Patients tab */}
            <TabsContent value="patients" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Assigned Patients ({assignedPatients.length})</CardTitle>
                  <CardDescription>
                    Active admissions currently under this selection
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {assignedPatients.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      No active patients found for this doctor selection.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {assignedPatients.map((patient) => (
                        <div
                          key={patient.id}
                          className="border rounded-lg p-4 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-semibold text-foreground">
                                {patient.name}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                Age: {patient.age ?? "N/A"} • Room: {patient.room}
                              </p>
                            </div>
                            <Badge className={getStatusColor(patient.status)}>
                              {patient.status}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">
                                Condition:
                              </span>
                              <p className="font-medium text-foreground">
                                {patient.condition}
                              </p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">
                                Blood Pressure:
                              </span>
                              <p className="font-medium text-foreground">
                                {patient.vitals.bp}
                              </p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">
                                Heart Rate:
                              </span>
                              <p className="font-medium text-foreground">
                                {patient.vitals.hr} bpm
                              </p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">
                                Temperature:
                              </span>
                              <p className="font-medium text-foreground">
                                {patient.vitals.temp}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t">
                            <span className="text-xs text-muted-foreground">
                              Admitted / created:{" "}
                              {new Date(patient.lastUpdate).toLocaleString()}
                            </span>
                            <div className="space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleViewChart(patient)}
                              >
                                View Chart
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => handleMarkTreated(patient)}
                              >
                                Mark Treated
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Schedule tab */}
            <TabsContent value="schedule" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Today&apos;s Schedule</CardTitle>
                  <CardDescription>
                    Auto-generated from your current assigned patients
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {todaySchedule.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      No schedule generated. Once you have assigned patients, they will
                      appear here.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {todaySchedule.map((appointment, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 border rounded-lg"
                        >
                          <div className="flex items-center gap-4">
                            <div className="text-center">
                              <div className="font-semibold text-foreground">
                                {appointment.time}
                              </div>
                            </div>
                            <div>
                              <h4 className="font-medium text-foreground">
                                {appointment.patient}
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                {appointment.type} • {appointment.room}
                              </p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Records tab */}
            <TabsContent value="records" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Medical Records Access</CardTitle>
                  <CardDescription>
                    Search and access patient medical records
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg
                        className="w-8 h-8 text-muted-foreground"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Medical Records System
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Access patient histories, lab results, and treatment plans
                    </p>
                    <Button onClick={() => setShowRecords(true)}>
                      Access Records System
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </ProtectedRoute>
  )
}
