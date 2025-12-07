import { Router, Request, Response } from "express";
import { pool } from "../db";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  console.log("GET /api/users called");
  try {
    const result = await pool.query("SELECT * FROM users ORDER BY created_at DESC");
    console.log(`/api/users working – returned ${result.rowCount} rows`);
    return res.json(result.rows);
  } catch (err: any) {
    return res.status(500).json({ error: "Failed to fetch users", details: err.message });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  console.log("GET /api/users/:id called");
  try {
    const result = await pool.query("SELECT * FROM users WHERE id = $1", [req.params.id]);
    if (!result.rowCount) return res.status(404).json({ error: "User not found" });
    return res.json(result.rows[0]);
  } catch (err: any) {
    return res.status(500).json({ error: "Failed to fetch user", details: err.message });
  }
});

export default router;
