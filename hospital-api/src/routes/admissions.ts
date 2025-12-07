import { Router, Request, Response } from "express"
import { pool } from "../db"

const router = Router()

// ----- Status type + allowed values -----

export type AdmissionStatus = "Active" | "Discharged" | "Transferred"

const STATUS_VALUES: AdmissionStatus[] = ["Active", "Discharged", "Transferred"]

// GET /api/admissions  → all admissions
router.get("/", async (req: Request, res: Response) => {
  console.log("GET /api/admissions called")

  try {
    const result = await pool.query(
      "SELECT * FROM admissions ORDER BY admission_date DESC"
    )

    console.log(
      `/api/admissions working properly – returned ${result.rowCount} rows`
    )
    return res.status(200).json(result.rows)
  } catch (err: any) {
    console.error("Error in GET /api/admissions:", err)
    return res.status(500).json({
      error: "Failed to fetch admissions",
      details: err.message ?? String(err),
    })
  }
})

// GET /api/admissions/:id  → single admission
router.get("/:id", async (req: Request, res: Response) => {
  console.log("GET /api/admissions/:id called with id =", req.params.id)

  try {
    const result = await pool.query("SELECT * FROM admissions WHERE id = $1", [
      req.params.id,
    ])

    if (result.rowCount === 0) {
      console.log("Admission not found")
      return res.status(404).json({ error: "Admission not found" })
    }

    console.log("/api/admissions/:id working properly")
    return res.status(200).json(result.rows[0])
  } catch (err: any) {
    console.error("Error in GET /api/admissions/:id:", err)
    return res.status(500).json({
      error: "Failed to fetch admission",
      details: err.message ?? String(err),
    })
  }
})

// POST /api/admissions  → quick admit a patient
router.post("/", async (req: Request, res: Response) => {
  console.log("POST /api/admissions called", req.body)

  const {
    hospital_id,
    patient_id,
    bed_id = null,
    admitting_doctor_id = null,
    admission_type = "Regular",
    diagnosis = null,
    treatment_plan = null,
  } = req.body || {}

  if (!hospital_id || !patient_id) {
    return res.status(400).json({
      error: "hospital_id and patient_id are required",
    })
  }

  try {
    const result = await pool.query(
      `
      INSERT INTO admissions (
        hospital_id,
        patient_id,
        bed_id,
        admitting_doctor_id,
        admission_type,
        diagnosis,
        treatment_plan,
        status,
        discharge_summary,
        total_cost
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, 'Active', NULL, NULL)
      RETURNING *
      `,
      [
        hospital_id,
        patient_id,
        bed_id,
        admitting_doctor_id,
        admission_type,
        diagnosis,
        treatment_plan,
      ]
    )

    console.log("POST /api/admissions – created admission", result.rows[0].id)
    return res.status(201).json(result.rows[0])
  } catch (err: any) {
    console.error("Error in POST /api/admissions:", err)
    return res.status(500).json({
      error: "Failed to create admission",
      details: err.message ?? String(err),
    })
  }
})

// PATCH /api/admissions/:id/status  → update admission status
router.patch("/:id/status", async (req: Request, res: Response) => {
  console.log("PATCH /api/admissions/:id/status called with id =", req.params.id)

  const { status } = req.body as { status?: AdmissionStatus }

  if (!status || !STATUS_VALUES.includes(status)) {
    return res.status(400).json({
      error: "Invalid or missing status",
    })
  }

  try {
    const result = await pool.query(
      `
      UPDATE admissions
      SET status = $1::varchar,
          updated_at = NOW(),
          discharge_date = CASE
            WHEN $1::varchar = 'Discharged'::varchar THEN NOW()
            ELSE discharge_date
          END
      WHERE id = $2
      RETURNING *
      `,
      [status, req.params.id]
    )

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Admission not found" })
    }

    console.log("PATCH /api/admissions/:id/status – updated")
    return res.status(200).json(result.rows[0])
  } catch (err: any) {
    console.error("Error in PATCH /api/admissions/:id/status:", err)
    return res.status(500).json({
      error: "Failed to update admission status",
      details: err.message ?? String(err),
    })
  }
})

// DELETE /api/admissions/:id  → hard delete
router.delete("/:id", async (req: Request, res: Response) => {
  console.log("DELETE /api/admissions/:id called with id =", req.params.id)

  try {
    const result = await pool.query(
      "DELETE FROM admissions WHERE id = $1 RETURNING *",
      [req.params.id]
    )

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Admission not found" })
    }

    console.log("DELETE /api/admissions/:id – deleted")
    return res.status(200).json({ success: true })
  } catch (err: any) {
    console.error("Error in DELETE /api/admissions/:id:", err)
    return res.status(500).json({
      error: "Failed to delete admission",
      details: err.message ?? String(err),
    })
  }
})

export default router
