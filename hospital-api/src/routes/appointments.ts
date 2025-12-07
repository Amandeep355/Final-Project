import { Router, Request, Response } from "express"
import { pool } from "../db"

const router = Router()

type AppointmentStatus = "Scheduled" | "Completed" | "Cancelled"

// GET /api/appointments – list all (keep if you already had it)
router.get("/", async (req: Request, res: Response) => {
  console.log("GET /api/appointments called")

  try {
    const result = await pool.query(
      `SELECT *
       FROM appointments
       ORDER BY appointment_date DESC, appointment_time DESC`
    )

    console.log(`/api/appointments returned ${result.rowCount} rows`)
    return res.status(200).json(result.rows)
  } catch (err: any) {
    console.error("Error in GET /api/appointments:", err)
    return res.status(500).json({
      error: "Failed to fetch appointments",
      details: err.message ?? String(err),
    })
  }
})

// POST /api/appointments – create a new appointment
router.post("/", async (req: Request, res: Response) => {
  console.log("POST /api/appointments called", req.body)

  const {
    hospital_id,
    patient_id,
    doctor_id,
    appointment_date,
    appointment_time,
    status = "Scheduled",
    appointment_type = "Consultation",
    notes = null,
  } = req.body || {}

  if (!hospital_id || !patient_id || !doctor_id || !appointment_date || !appointment_time) {
    return res.status(400).json({
      error: "hospital_id, patient_id, doctor_id, appointment_date and appointment_time are required",
    })
  }

  const allowedStatus: AppointmentStatus[] = ["Scheduled", "Completed", "Cancelled"]
  if (!allowedStatus.includes(status)) {
    return res.status(400).json({ error: "Invalid status value" })
  }

  try {
    const result = await pool.query(
      `
      INSERT INTO appointments (
        hospital_id,
        patient_id,
        doctor_id,
        appointment_date,
        appointment_time,
        status,
        appointment_type,
        notes
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
      `,
      [
        hospital_id,
        patient_id,
        doctor_id,
        appointment_date,     // date 'YYYY-MM-DD'
        appointment_time,     // time 'HH:MM:SS'
        status,
        appointment_type,
        notes,
      ],
    )

    console.log("POST /api/appointments – created", result.rows[0].id)
    return res.status(201).json(result.rows[0])
  } catch (err: any) {
    console.error("Error in POST /api/appointments:", err)
    return res.status(500).json({
      error: "Failed to create appointment",
      details: err.message ?? String(err),
    })
  }
})

export default router
