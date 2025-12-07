"use client"

import { useEffect, useMemo, useState } from "react"
import api from "@/lib/api-client"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type AppointmentStatus = "Scheduled" | "In Progress" | "Completed" | "Cancelled" | "No Show"
type AppointmentType = "Consultation" | "Follow-up" | "Emergency" | "Surgery"

type Appointment = {
  id: string
  hospital_id: string
  patient_id: string
  doctor_id: string
  appointment_date: string
  appointment_time: string
  status: AppointmentStatus
  appointment_type: AppointmentType
  notes: string | null
  queue_position: number | null
  estimated_wait_time: number | null
  created_at: string
  updated_at: string
}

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

function isFutureOrToday(dateStr: string, timeStr: string) {
  const dt = new Date(`${dateStr}T${timeStr}`)
  const now = new Date()
  return dt.getTime() >= now.getTime()
}

function PatientDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [admissions, setAdmissions] = useState<Admission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        const [apptRes, admRes] = await Promise.all([
          api.get<Appointment[]>("/api/appointments"),
          api.get<Admission[]>("/api/admissions"),
        ])

        setAppointments(apptRes.data)
        setAdmissions(admRes.data)

        console.log("PatientDashboard: appointments", apptRes.data.length)
        console.log("PatientDashboard: admissions", admRes.data.length)
      } catch (err) {
        console.error("Failed to load patient dashboard data", err)
        setError("Failed to load your appointments and admissions from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    const interval = setInterval(fetchData, 60000)
    return () => clearInterval(interval)
  }, [])

  const appointmentStats = useMemo(() => {
    const total = appointments.length

    const upcoming = appointments.filter((a) =>
      isFutureOrToday(a.appointment_date, a.appointment_time),
    ).length

    const completed = appointments.filter((a) => a.status === "Completed").length
    const cancelled = appointments.filter(
      (a) => a.status === "Cancelled" || a.status === "No Show",
    ).length

    return { total, upcoming, completed, cancelled }
  }, [appointments])

  const activeAdmissions = useMemo(
    () => admissions.filter((a) => a.status === "Active"),
    [admissions],
  )

  const upcomingAppointments = useMemo(() => {
    return appointments
      .filter((a) => isFutureOrToday(a.appointment_date, a.appointment_time))
      .sort((a, b) => {
        const da = new Date(`${a.appointment_date}T${a.appointment_time}`).getTime()
        const db = new Date(`${b.appointment_date}T${b.appointment_time}`).getTime()
        return da - db
      })
      .slice(0, 5) // only show next few
  }, [appointments])

  const recentAppointments = useMemo(() => {
    return appointments
      .filter((a) => !isFutureOrToday(a.appointment_date, a.appointment_time))
      .sort((a, b) => {
        const da = new Date(`${a.appointment_date}T${a.appointment_time}`).getTime()
        const db = new Date(`${b.appointment_date}T${b.appointment_time}`).getTime()
        return db - da
      })
      .slice(0, 5)
  }, [appointments])

  const getStatusVariant = (status: AppointmentStatus) => {
    switch (status) {
      case "Scheduled":
        return "outline"
      case "In Progress":
        return "default"
      case "Completed":
        return "secondary"
      case "Cancelled":
      case "No Show":
        return "destructive"
      default:
        return "outline"
    }
  }

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Patient Dashboard</CardTitle>
          <CardDescription>Loading your appointments and admissions…</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Fetching data from server…</p>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Patient Dashboard</CardTitle>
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
    <div className="space-y-6">
      {/* Summary card */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle className="font-serif">Welcome to your health overview</CardTitle>
            <CardDescription>Track your upcoming appointments and hospital stays</CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-xs">
              Appointments: {appointmentStats.total}
            </Badge>
            <Badge variant="outline" className="text-xs">
              Upcoming: {appointmentStats.upcoming}
            </Badge>
            <Badge variant="outline" className="text-xs">
              Completed: {appointmentStats.completed}
            </Badge>
            <Badge variant="outline" className="text-xs">
              Cancelled / No show: {appointmentStats.cancelled}
            </Badge>
            <Badge variant="outline" className="text-xs">
              Active admissions: {activeAdmissions.length}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming appointments */}
        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <div>
              <CardTitle className="font-serif">Upcoming appointments</CardTitle>
              <CardDescription>Your next scheduled visits</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            {upcomingAppointments.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                You have no upcoming appointments.
              </p>
            ) : (
              <div className="space-y-2 text-xs">
                <div className="grid grid-cols-5 gap-2 font-medium text-muted-foreground border-b border-border pb-2">
                  <div>Date</div>
                  <div>Time</div>
                  <div>Type</div>
                  <div>Status</div>
                  <div>Queue / Wait</div>
                </div>
                {upcomingAppointments.map((a) => (
                  <div
                    key={a.id}
                    className="grid grid-cols-5 gap-2 items-center border-b border-border/50 py-2"
                  >
                    <div className="text-foreground">
                      {new Date(a.appointment_date).toLocaleDateString()}
                    </div>
                    <div className="text-muted-foreground">
                      {a.appointment_time.slice(0, 5)}
                    </div>
                    <div className="text-muted-foreground">{a.appointment_type}</div>
                    <div>
                      <Badge
                        variant={getStatusVariant(a.status)}
                        className="text-[11px]"
                      >
                        {a.status}
                      </Badge>
                    </div>
                    <div className="text-muted-foreground">
                      {a.queue_position != null && (
                        <span>Queue #{a.queue_position}</span>
                      )}
                      {a.estimated_wait_time != null && (
                        <span>
                          {a.queue_position != null ? " · " : ""}
                          ~{a.estimated_wait_time} min
                        </span>
                      )}
                      {a.queue_position == null && a.estimated_wait_time == null && "—"}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent appointments */}
        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <div>
              <CardTitle className="font-serif">Recent appointments</CardTitle>
              <CardDescription>Your last visits and their outcome</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            {recentAppointments.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No previous appointments found in the system.
              </p>
            ) : (
              <div className="space-y-2 text-xs">
                <div className="grid grid-cols-5 gap-2 font-medium text-muted-foreground border-b border-border pb-2">
                  <div>Date</div>
                  <div>Time</div>
                  <div>Type</div>
                  <div>Status</div>
                  <div>Notes</div>
                </div>
                {recentAppointments.map((a) => (
                  <div
                    key={a.id}
                    className="grid grid-cols-5 gap-2 items-center border-b border-border/50 py-2"
                  >
                    <div className="text-foreground">
                      {new Date(a.appointment_date).toLocaleDateString()}
                    </div>
                    <div className="text-muted-foreground">
                      {a.appointment_time.slice(0, 5)}
                    </div>
                    <div className="text-muted-foreground">{a.appointment_type}</div>
                    <div>
                      <Badge
                        variant={getStatusVariant(a.status)}
                        className="text-[11px]"
                      >
                        {a.status}
                      </Badge>
                    </div>
                    <div className="text-muted-foreground truncate">
                      {a.notes ? a.notes : "—"}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Active admissions */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Active admissions</CardTitle>
          <CardDescription>Your ongoing hospital stays (if any)</CardDescription>
        </CardHeader>
        <CardContent>
          {activeAdmissions.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              You are not currently admitted in the hospital system.
            </p>
          ) : (
            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-5 gap-2 font-medium text-muted-foreground border-b border-border pb-2">
                <div>Admission ID</div>
                <div>Type</div>
                <div>Status</div>
                <div>Admitted on</div>
                <div>Last updated</div>
              </div>
              {activeAdmissions.map((a) => (
                <div
                  key={a.id}
                  className="grid grid-cols-5 gap-2 items-center border-b border-border/50 py-2"
                >
                  <div className="font-mono text-[11px] truncate" title={a.id}>
                    {a.id}
                  </div>
                  <div className="text-muted-foreground">{a.admission_type}</div>
                  <div>
                    <Badge variant="default" className="text-[11px]">
                      {a.status}
                    </Badge>
                  </div>
                  <div className="text-muted-foreground">
                    {new Date(a.admission_date).toLocaleDateString()}
                  </div>
                  <div className="text-muted-foreground">
                    {new Date(a.updated_at).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

// named + default exports so existing imports keep working
export { PatientDashboard }
export default PatientDashboard
