import { Router, Request, Response } from "express";
import { pool } from "../db";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  console.log("GET /api/departments called");
  try {
    const result = await pool.query("SELECT * FROM departments ORDER BY name ASC");
    console.log(`/api/departments working – returned ${result.rowCount} rows`);
    return res.json(result.rows);
  } catch (err: any) {
    return res.status(500).json({ error: "Failed to fetch departments", details: err.message });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  console.log("GET /api/departments/:id called");
  try {
    const result = await pool.query("SELECT * FROM departments WHERE id = $1", [req.params.id]);
    if (!result.rowCount) return res.status(404).json({ error: "Department not found" });
    return res.json(result.rows[0]);
  } catch (err: any) {
    return res.status(500).json({ error: "Failed to fetch department", details: err.message });
  }
});

export default router;
