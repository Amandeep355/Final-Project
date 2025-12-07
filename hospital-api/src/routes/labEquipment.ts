import { Router, Request, Response } from "express";
import { pool } from "../db";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  console.log("GET /api/lab-equipment called");
  try {
    const result = await pool.query(
      "SELECT * FROM lab_equipment ORDER BY created_at DESC"
    );
    console.log(`/api/lab-equipment working – returned ${result.rowCount} rows`);
    return res.json(result.rows);
  } catch (err: any) {
    return res.status(500).json({ error: "Failed to fetch equipment", details: err.message });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  console.log("GET /api/lab-equipment/:id called");
  try {
    const result = await pool.query(
      "SELECT * FROM lab_equipment WHERE id = $1",
      [req.params.id]
    );
    if (!result.rowCount) return res.status(404).json({ error: "Equipment not found" });
    return res.json(result.rows[0]);
  } catch (err: any) {
    return res.status(500).json({ error: "Failed to fetch equipment", details: err.message });
  }
});

export default router;
