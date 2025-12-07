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
import { Input } from "@/components/ui/input"

type UserRole = "hospital_admin" | "doctor" | "nurse" | "patient" | "city_authority"

type User = {
  id: string
  email: string
  password_hash: string
  role: UserRole
  first_name: string
  last_name: string
  phone: string | null
  is_active: boolean | null
  hospital_id: string | null
  created_at: string
  updated_at: string
}

type Doctor = {
  id: string
  user_id: string
  hospital_id: string
  department_id: string
  specialization: string
  license_number: string
  max_patients_per_day: number | null
  consultation_fee: string | null
  is_available: boolean | null
  created_at: string
}

type Department = {
  id: string
  hospital_id: string
  name: string
  description: string | null
  head_doctor_id: string | null
  is_active: boolean | null
  created_at: string
}

type StaffRoleFilter = "All" | "hospital_admin" | "doctor" | "nurse" | "city_authority"
type AvailabilityFilter = "all" | "available" | "unavailable"

type StaffRow = {
  userId: string
  doctorId: string | null
  name: string
  email: string
  phone: string | null
  role: Exclude<UserRole, "patient">
  hospitalId: string | null
  departmentId: string | null
  departmentName: string | null
  specialization: string | null
  isAvailable: boolean | null
  maxPatientsPerDay: number | null
  consultationFee: string | null
}

function StaffManagement() {
  const [users, setUsers] = useState<User[]>([])
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [departments, setDepartments] = useState<Department[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [roleFilter, setRoleFilter] = useState<StaffRoleFilter>("All")
  const [departmentFilter, setDepartmentFilter] = useState<string>("All")
  const [availabilityFilter, setAvailabilityFilter] = useState<AvailabilityFilter>("all")
  const [search, setSearch] = useState("")

  useEffect(() => {
    async function fetchStaff() {
      try {
        setLoading(true)
        setError(null)

        const [uRes, dRes, deptRes] = await Promise.all([
          api.get<User[]>("/api/users"),
          api.get<Doctor[]>("/api/doctors"),
          api.get<Department[]>("/api/departments"),
        ])

        setUsers(uRes.data)
        setDoctors(dRes.data)
        setDepartments(deptRes.data)

        console.log("StaffManagement: users", uRes.data.length)
        console.log("StaffManagement: doctors", dRes.data.length)
        console.log("StaffManagement: departments", deptRes.data.length)
      } catch (err) {
        console.error("Failed to load staff data", err)
        setError("Failed to load staff data from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchStaff()

    const interval = setInterval(fetchStaff, 60000)
    return () => clearInterval(interval)
  }, [])

  const staff: StaffRow[] = useMemo(() => {
    if (!users.length) return []

    const deptMap = new Map<string, Department>()
    for (const dept of departments) {
      deptMap.set(dept.id, dept)
    }

    const docByUserId = new Map<string, Doctor>()
    for (const doc of doctors) {
      docByUserId.set(doc.user_id, doc)
    }

    const nonPatients = users.filter((u) => u.role !== "patient")

    return nonPatients.map((u) => {
      const doctor = u.role === "doctor" ? docByUserId.get(u.id) ?? null : null
      const dept = doctor?.department_id ? deptMap.get(doctor.department_id) ?? null : null

      return {
        userId: u.id,
        doctorId: doctor?.id ?? null,
        name: `${u.first_name} ${u.last_name}`,
        email: u.email,
        phone: u.phone,
        role: u.role as Exclude<UserRole, "patient">,
        hospitalId: u.hospital_id,
        departmentId: doctor?.department_id ?? null,
        departmentName: dept?.name ?? null,
        specialization: doctor?.specialization ?? null,
        isAvailable: doctor?.is_available ?? null,
        maxPatientsPerDay: doctor?.max_patients_per_day ?? null,
        consultationFee: doctor?.consultation_fee ?? null,
      }
    })
  }, [users, doctors, departments])

  const departmentOptions = useMemo(() => {
    const names = new Map<string, string>()
    for (const d of departments) {
      if (d.is_active !== false) {
        names.set(d.id, d.name)
      }
    }
    return Array.from(names.entries())
  }, [departments])

  const stats = useMemo(() => {
    const total = staff.length
    const doctorsCount = staff.filter((s) => s.role === "doctor").length
    const nursesCount = staff.filter((s) => s.role === "nurse").length
    const adminsCount = staff.filter((s) => s.role === "hospital_admin").length
    const cityAuthCount = staff.filter((s) => s.role === "city_authority").length
    const availableDoctors = staff.filter(
      (s) => s.role === "doctor" && s.isAvailable === true,
    ).length

    return {
      total,
      doctorsCount,
      nursesCount,
      adminsCount,
      cityAuthCount,
      availableDoctors,
    }
  }, [staff])

  const filteredStaff = useMemo(() => {
    return staff.filter((s) => {
      if (roleFilter !== "All" && s.role !== roleFilter) return false

      if (departmentFilter !== "All") {
        if (!s.departmentId || s.departmentId !== departmentFilter) return false
      }

      if (availabilityFilter === "available" && s.role === "doctor") {
        if (!s.isAvailable) return false
      }

      if (availabilityFilter === "unavailable" && s.role === "doctor") {
        if (s.isAvailable) return false
      }

      if (availabilityFilter !== "all" && s.role !== "doctor") {
        // non-doctor staff ignored by availability filter
      }

      if (search.trim()) {
        const sText = search.toLowerCase()
        const combined = `${s.name} ${s.email} ${s.specialization ?? ""} ${
          s.departmentName ?? ""
        }`.toLowerCase()
        if (!combined.includes(sText)) return false
      }

      return true
    })
  }, [staff, roleFilter, departmentFilter, availabilityFilter, search])

  const getRoleLabel = (role: StaffRow["role"]) => {
    switch (role) {
      case "hospital_admin":
        return "Hospital Admin"
      case "doctor":
        return "Doctor"
      case "nurse":
        return "Nurse"
      case "city_authority":
        return "City Authority"
      default:
        return role
    }
  }

  const getRoleVariant = (role: StaffRow["role"]) => {
    switch (role) {
      case "hospital_admin":
        return "secondary"
      case "doctor":
        return "default"
      case "nurse":
        return "outline"
      case "city_authority":
        return "outline"
      default:
        return "outline"
    }
  }

  const getAvailabilityLabel = (s: StaffRow) => {
    if (s.role !== "doctor") return "—"
    if (s.isAvailable == null) return "Unknown"
    return s.isAvailable ? "Available" : "Not available"
  }

  const getAvailabilityVariant = (s: StaffRow) => {
    if (s.role !== "doctor" || s.isAvailable == null) return "outline"
    return s.isAvailable ? "secondary" : "destructive"
  }

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Staff Management</CardTitle>
          <CardDescription>Loading hospital staff and doctors…</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Fetching staff data from server…</p>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Staff Management</CardTitle>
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
          <CardTitle className="font-serif">Staff Management</CardTitle>
          <CardDescription>
            View doctors, nurses and administrative staff for this hospital
          </CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Badge variant="outline">Total staff: {stats.total}</Badge>
          <Badge variant="outline">Doctors: {stats.doctorsCount}</Badge>
          <Badge variant="outline">Nurses: {stats.nursesCount}</Badge>
          <Badge variant="outline">Admins: {stats.adminsCount}</Badge>
          <Badge variant="outline">City authorities: {stats.cityAuthCount}</Badge>
          <Badge variant="outline">
            Available doctors: {stats.availableDoctors}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 text-xs">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Role</span>
            <Select
              value={roleFilter}
              onValueChange={(v) =>
                setRoleFilter(v as StaffRoleFilter)
              }
            >
              <SelectTrigger className="h-8 w-[170px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All staff</SelectItem>
                <SelectItem value="doctor">Doctors</SelectItem>
                <SelectItem value="nurse">Nurses</SelectItem>
                <SelectItem value="hospital_admin">Hospital admins</SelectItem>
                <SelectItem value="city_authority">City authorities</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Department</span>
            <Select
              value={departmentFilter}
              onValueChange={(v) => setDepartmentFilter(v)}
            >
              <SelectTrigger className="h-8 w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All departments</SelectItem>
                {departmentOptions.map(([id, name]) => (
                  <SelectItem key={id} value={id}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Doctor availability</span>
            <Select
              value={availabilityFilter}
              onValueChange={(v) =>
                setAvailabilityFilter(v as AvailabilityFilter)
              }
            >
              <SelectTrigger className="h-8 w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Ignore availability</SelectItem>
                <SelectItem value="available">Available only</SelectItem>
                <SelectItem value="unavailable">Not available</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <Input
              placeholder="Search by name, email, specialization…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8"
            />
          </div>
        </div>

        {/* Table */}
        <div className="border border-border rounded-lg divide-y divide-border">
          <div className="grid grid-cols-7 gap-2 px-3 py-2 font-medium text-muted-foreground">
            <div>Name</div>
            <div>Role</div>
            <div>Department</div>
            <div>Specialization</div>
            <div>Availability</div>
            <div>Contact</div>
            <div>Limits</div>
          </div>
          {filteredStaff.length === 0 ? (
            <div className="px-3 py-4 text-muted-foreground">
              No staff match the selected filters.
            </div>
          ) : (
            filteredStaff.map((s) => (
              <div
                key={s.userId}
                className="grid grid-cols-7 gap-2 px-3 py-2 items-center"
              >
                <div className="text-foreground">{s.name}</div>
                <div>
                  <Badge
                    variant={getRoleVariant(s.role)}
                    className="text-[11px]"
                  >
                    {getRoleLabel(s.role)}
                  </Badge>
                </div>
                <div className="text-muted-foreground">
                  {s.departmentName ?? "—"}
                </div>
                <div className="text-muted-foreground">
                  {s.specialization ?? (s.role === "doctor" ? "—" : "N/A")}
                </div>
                <div>
                  <Badge
                    variant={getAvailabilityVariant(s)}
                    className="text-[11px]"
                  >
                    {getAvailabilityLabel(s)}
                  </Badge>
                </div>
                <div className="text-muted-foreground">
                  <div>{s.email}</div>
                  {s.phone && <div>{s.phone}</div>}
                </div>
                <div className="text-muted-foreground">
                  {s.role === "doctor" ? (
                    <>
                      {s.maxPatientsPerDay != null && (
                        <div>Max patients: {s.maxPatientsPerDay}</div>
                      )}
                      {s.consultationFee != null && (
                        <div>Fee: {s.consultationFee}</div>
                      )}
                      {s.maxPatientsPerDay == null &&
                        s.consultationFee == null &&
                        "—"}
                    </>
                  ) : (
                    "—"
                  )}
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
export { StaffManagement }
export default StaffManagement
