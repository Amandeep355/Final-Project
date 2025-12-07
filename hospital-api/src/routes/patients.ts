import { Router, Request, Response } from "express";
import { pool } from "../db";

const router = Router();

// GET /api/patients  -> all patients
router.get("/", async (req: Request, res: Response) => {
  console.log(" GET /api/patients called");

  try {
    const result = await pool.query(
      "SELECT * FROM patients ORDER BY created_at DESC"
    );

    console.log(
      ` /api/patients working properly – returned ${result.rowCount} rows`
    );
    return res.status(200).json(result.rows);
  } catch (err: any) {
    console.error("Error in GET /api/patients:", err);
    return res.status(500).json({
      error: "Failed to fetch patients",
      details: err.message ?? String(err),
    });
  }
});

// POST /api/patients  -> create a new patient
router.post("/", async (req: Request, res: Response) => {
  console.log(" POST /api/patients called with body:", req.body);

  try {
    const {
      first_name,
      last_name,
      date_of_birth, // expected format: "YYYY-MM-DD"
      gender,
      phone,
      email,
      address,
      emergency_contact_name,
      emergency_contact_phone,
      blood_group,
      allergies,
      medical_history,
      // patient_id is optional in body – we auto-generate if missing
      patient_id,
    } = req.body;

    // Basic validation
    if (!first_name || !last_name || !date_of_birth || !phone) {
      return res.status(400).json({
        error:
          "first_name, last_name, date_of_birth and phone are required fields",
      });
    }

    // Auto-generate a patient_id if not provided (e.g. P123456)
    const generatedPatientId =
      patient_id || `P${Date.now().toString().slice(-6)}`;

    const insertQuery = `
      INSERT INTO patients (
        patient_id,
        first_name,
        last_name,
        date_of_birth,
        gender,
        phone,
        email,
        address,
        emergency_contact_name,
        emergency_contact_phone,
        blood_group,
        allergies,
        medical_history
      )
      VALUES (
        $1, $2, $3, $4, $5,
        $6, $7, $8, $9, $10,
        $11, $12, $13
      )
      RETURNING *
    `;

    const values = [
      generatedPatientId,
      first_name,
      last_name,
      date_of_birth,
      gender || null,
      phone,
      email || null,
      address || null,
      emergency_contact_name || null,
      emergency_contact_phone || null,
      blood_group || null,
      allergies || null,
      medical_history || null,
    ];

    const result = await pool.query(insertQuery, values);

    console.log(" /api/patients – new patient created:", result.rows[0].id);
    // return the inserted row (contains auto-generated uuid id)
    return res.status(201).json(result.rows[0]);
  } catch (err: any) {
    console.error("Error in POST /api/patients:", err);
    return res.status(500).json({
      error: "Failed to create patient",
      details: err.message ?? String(err),
    });
  }
});

// GET /api/patients/:id  -> single patient
router.get("/:id", async (req: Request, res: Response) => {
  console.log("GET /api/patients/:id called with id =", req.params.id);

  try {
    const result = await pool.query(
      "SELECT * FROM patients WHERE id = $1",
      [req.params.id]
    );

    if (result.rowCount === 0) {
      console.log(" /api/patients/:id – no patient found");
      return res.status(404).json({ error: "Patient not found" });
    }

    console.log(" /api/patients/:id working properly");
    return res.status(200).json(result.rows[0]);
  } catch (err: any) {
    console.error("Error in GET /api/patients/:id:", err);
    return res.status(500).json({
      error: "Failed to fetch patient",
      details: err.message ?? String(err),
    });
  }
});

export default router;
