import { Router, Request, Response } from "express";
import { pool } from "../db";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  console.log("GET /api/laboratory-tests called");
  try {
    const result = await pool.query(
      "SELECT * FROM laboratory_tests ORDER BY ordered_date DESC"
    );
    console.log(`/api/laboratory-tests working – returned ${result.rowCount} rows`);
    return res.json(result.rows);
  } catch (err: any) {
    return res.status(500).json({ error: "Failed to fetch tests", details: err.message });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  console.log("GET /api/laboratory-tests/:id called");
  try {
    const result = await pool.query(
      "SELECT * FROM laboratory_tests WHERE id = $1",
      [req.params.id]
    );
    if (!result.rowCount) return res.status(404).json({ error: "Test not found" });
    return res.json(result.rows[0]);
  } catch (err: any) {
    return res.status(500).json({ error: "Failed to fetch test", details: err.message });
  }
});

export default router;
