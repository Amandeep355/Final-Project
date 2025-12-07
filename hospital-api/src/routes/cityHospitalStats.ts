import { Router, Request, Response } from "express";
import { pool } from "../db";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  console.log("GET /api/city-hospital-stats called");
  try {
    const result = await pool.query(
      "SELECT * FROM city_hospital_stats ORDER BY stat_date DESC"
    );
    console.log(`/api/city-hospital-stats working – returned ${result.rowCount} rows`);
    return res.json(result.rows);
  } catch (err: any) {
    console.error("Error:", err);
    return res.status(500).json({ error: "Failed to fetch stats", details: err.message });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  console.log("GET /api/city-hospital-stats/:id called");
  try {
    const result = await pool.query(
      "SELECT * FROM city_hospital_stats WHERE id = $1",
      [req.params.id]
    );
    if (!result.rowCount) return res.status(404).json({ error: "Stat not found" });
    return res.json(result.rows[0]);
  } catch (err: any) {
    return res.status(500).json({ error: "Failed to fetch stat", details: err.message });
  }
});

export default router;
