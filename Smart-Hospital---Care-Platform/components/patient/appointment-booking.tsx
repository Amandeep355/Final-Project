"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Clock } from "lucide-react"
import { format } from "date-fns"
import api from "@/lib/api-client"

interface Doctor {
  id: string
  hospital_id: string
  specialization: string
  license_number: string
  department_id: string
}

type AppointmentStatus = "Scheduled" | "Completed" | "Cancelled"

interface AppointmentPayload {
  patient_id: string
  doctor_id: string
  hospital_id: string
  appointment_date: string      // YYYY-MM-DD
  appointment_time: string      // HH:mm or HH:mm:ss
  status: AppointmentStatus
  notes: string | null
  appointment_type: string
}

// turn "DOC-KABIR-003" -> "Dr. Kabir"
function getDoctorDisplayName(doc: Doctor) {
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

export function AppointmentBooking() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [selectedDoctor, setSelectedDoctor] = useState("")
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedTime, setSelectedTime] = useState("")
  const [notes, setNotes] = useState("")
  const [isBooking, setIsBooking] = useState(false)
  const [bookingSuccess, setBookingSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadDoctors() {
      try {
        const res = await api.get<Doctor[]>("/api/doctors")
        setDoctors(res.data)
      } catch (err) {
        console.error("Failed to load doctors for booking", err)
        setError("Failed to load doctors. Please try again later.")
      }
    }

    loadDoctors()
  }, [])

  const allTimeSlots: string[] = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
  ]

  const timeSlots = selectedDoctor && selectedDate ? allTimeSlots : []

  // demo patient UUID from your patients table
  const DEMO_PATIENT_ID = "92e2e309-bf4e-4b2f-b59a-d10dbf410001"

  const handleBookAppointment = async () => {
    if (!selectedDoctor || !selectedDate || !selectedTime) return

    const doctor = doctors.find((d) => d.id === selectedDoctor)
    if (!doctor) {
      setError("Selected doctor not found.")
      return
    }

    setIsBooking(true)
    setError(null)

    try {
      const isoDate = format(selectedDate, "yyyy-MM-dd")

      const payload: AppointmentPayload = {
        patient_id: DEMO_PATIENT_ID,
        doctor_id: doctor.id,
        hospital_id: doctor.hospital_id,
        appointment_date: isoDate,               // ✅ pure date
        appointment_time: `${selectedTime}:00`,  // ✅ separate time for DB
        status: "Scheduled",
        appointment_type: "Consultation",
        notes: notes.trim() || null,
      }

      await api.post("/api/appointments", payload)

      setBookingSuccess(true)
      setSelectedDoctor("")
      setSelectedDate(undefined)
      setSelectedTime("")
      setNotes("")
    } catch (err: any) {
      console.error("Failed to book appointment", err)
      setError(err?.response?.data?.error ?? "Failed to book appointment")
    } finally {
      setIsBooking(false)
    }
  }

  if (bookingSuccess) {
    return (
      <Card className="border-border">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-chart-1 rounded-full flex items-center justify-center mx-auto mb-4">
            <CalendarIcon className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-serif font-bold text-foreground mb-2">
            Appointment Booked Successfully!
          </h3>
          <p className="text-muted-foreground mb-6">
            Your appointment has been scheduled. You will receive a confirmation email shortly.
          </p>
          <Button onClick={() => setBookingSuccess(false)}>Book Another Appointment</Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="font-serif">Book New Appointment</CardTitle>
        <CardDescription>
          Schedule an appointment with one of our healthcare professionals
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="doctor">Select Doctor</Label>
            <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a doctor" />
              </SelectTrigger>
              <SelectContent>
                {doctors.map((doctor) => (
                  <SelectItem key={doctor.id} value={doctor.id}>
                    {getDoctorDisplayName(doctor)} – {doctor.specialization}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Select Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal bg-transparent"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date() || date.getDay() === 0}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {selectedDoctor && selectedDate && (
          <div className="space-y-2">
            <Label>Available Time Slots</Label>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
              {timeSlots.map((time) => (
                <Button
                  key={time}
                  variant={selectedTime === time ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTime(time)}
                  className="flex items-center gap-1"
                >
                  <Clock className="w-3 h-3" />
                  {time}
                </Button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="notes">Additional Notes (Optional)</Label>
          <Textarea
            id="notes"
            placeholder="Describe your symptoms or reason for visit..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <Button
          onClick={handleBookAppointment}
          disabled={!selectedDoctor || !selectedDate || !selectedTime || isBooking}
          className="w-full"
        >
          {isBooking ? "Booking Appointment..." : "Book Appointment"}
        </Button>
      </CardContent>
    </Card>
  )
}
