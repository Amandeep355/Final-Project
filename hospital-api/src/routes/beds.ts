import { Router, Request, Response } from "express";
import { pool } from "../db";

const router = Router();

// GET /api/beds  → all beds
router.get("/", async (req: Request, res: Response) => {
  console.log("GET /api/beds called");

  try {
    const result = await pool.query(
      "SELECT * FROM beds ORDER BY hospital_id, ward, bed_number"
    );

    console.log(`/api/beds working properly - returned ${result.rowCount} rows`);
    return res.status(200).json(result.rows);
  } catch (err: any) {
    console.error("Error in GET /api/beds:", err);
    return res.status(500).json({
      error: "Failed to fetch beds",
      details: err.message ?? String(err),
    });
  }
});

// GET /api/beds/:id  → single bed by id
router.get("/:id", async (req: Request, res: Response) => {
  console.log("GET /api/beds/:id called with id =", req.params.id);

  try {
    const result = await pool.query(
      "SELECT * FROM beds WHERE id = $1",
      [req.params.id]
    );

    if (result.rowCount === 0) {
      console.log(" Bed not found");
      return res.status(404).json({ error: "Bed not found" });
    }

    console.log(" /api/beds/:id working properly");
    return res.status(200).json(result.rows[0]);
  } catch (err: any) {
    console.error(" Error in GET /api/beds/:id:", err);
    return res.status(500).json({
      error: "Failed to fetch bed",
      details: err.message ?? String(err),
    });
  }
});

export default router;
