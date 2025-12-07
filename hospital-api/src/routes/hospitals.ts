import { Router, Request, Response } from "express";
import { pool } from "../db";

const router = Router();

// GET all hospitals
router.get("/", async (req: Request, res: Response) => {
  console.log(" GET /api/hospitals called");

  try {
    const result = await pool.query("SELECT * FROM hospitals ORDER BY created_at DESC");

    console.log(` /api/hospitals working properly - returned ${result.rowCount} rows`);
    return res.status(200).json(result.rows);
  } catch (err: any) {
    console.error(" Error in GET /api/hospitals:", err.message);
    return res.status(500).json({ error: "Failed to fetch hospitals" });
  }
});

// GET single hospital by ID
router.get("/:id", async (req: Request, res: Response) => {
  console.log(" GET /api/hospitals/:id called with id =", req.params.id);

  try {
    const result = await pool.query(
      "SELECT * FROM hospitals WHERE id = $1",
      [req.params.id]
    );

    if (result.rowCount === 0) {
      console.log(" No hospital found");
      return res.status(404).json({ error: "Hospital not found" });
    }

    console.log("/api/hospitals/:id working properly");
    return res.status(200).json(result.rows[0]);
  } catch (err: any) {
    console.error(" Error in GET /api/hospitals/:id:", err.message);
    return res.status(500).json({ error: "Failed to fetch hospital" });
  }
});

export default router;
