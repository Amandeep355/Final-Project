import { Router, Request, Response } from "express";
import { pool } from "../db";

const router = Router();

// GET /api/doctors → all doctors
router.get("/", async (req: Request, res: Response) => {
  console.log("GET /api/doctors called");

  try {
    const result = await pool.query(
      `SELECT *
       FROM doctors
       ORDER BY hospital_id, department_id, created_at DESC`
    );

    console.log(`/api/doctors working properly – returned ${result.rowCount} rows`);
    return res.status(200).json(result.rows);
  } catch (err: any) {
    console.error("Error in GET /api/doctors:", err);
    return res.status(500).json({
      error: "Failed to fetch doctors",
      details: err.message ?? String(err),
    });
  }
});

// GET /api/doctors/:id → single doctor by id
router.get("/:id", async (req: Request, res: Response) => {
  console.log("GET /api/doctors/:id called with id =", req.params.id);

  try {
    const result = await pool.query(
      "SELECT * FROM doctors WHERE id = $1",
      [req.params.id]
    );

    if (result.rowCount === 0) {
      console.log("/api/doctors/:id – doctor not found");
      return res.status(404).json({ error: "Doctor not found" });
    }

    console.log("/api/doctors/:id working properly");
    return res.status(200).json(result.rows[0]);
  } catch (err: any) {
    console.error("Error in GET /api/doctors/:id:", err);
    return res.status(500).json({
      error: "Failed to fetch doctor",
      details: err.message ?? String(err),
    });
  }
});

export default router;
