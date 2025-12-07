import { Router, Request, Response } from "express";
import { pool } from "../db";

const router = Router();

// GET /api/opd-queue → all OPD queue entries
router.get("/", async (req: Request, res: Response) => {
  console.log("GET /api/opd-queue called");

  try {
    const result = await pool.query(
      `SELECT *
       FROM opd_queue
       ORDER BY queue_date DESC, queue_position ASC`
    );

    console.log(`/api/opd-queue working properly – returned ${result.rowCount} rows`);
    return res.status(200).json(result.rows);
  } catch (err: any) {
    console.error("Error in GET /api/opd-queue:", err);
    return res.status(500).json({
      error: "Failed to fetch OPD queue",
      details: err.message ?? String(err),
    });
  }
});

// GET /api/opd-queue/:id → single OPD queue entry by id
router.get("/:id", async (req: Request, res: Response) => {
  console.log("GET /api/opd-queue/:id called with id =", req.params.id);

  try {
    const result = await pool.query(
      "SELECT * FROM opd_queue WHERE id = $1",
      [req.params.id]
    );

    if (result.rowCount === 0) {
      console.log("/api/opd-queue/:id – no entry found");
      return res.status(404).json({ error: "OPD queue entry not found" });
    }

    console.log("/api/opd-queue/:id working properly");
    return res.status(200).json(result.rows[0]);
  } catch (err: any) {
    console.error("Error in GET /api/opd-queue/:id:", err);
    return res.status(500).json({
      error: "Failed to fetch OPD queue entry",
      details: err.message ?? String(err),
    });
  }
});

export default router;
