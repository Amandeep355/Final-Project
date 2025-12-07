import { Router, Request, Response } from "express";
import { pool } from "../db";

const router = Router();

// GET /api/inventory-transactions → all transactions
router.get("/", async (req: Request, res: Response) => {
  console.log("GET /api/inventory-transactions called");

  try {
    const result = await pool.query(
      `SELECT *
       FROM inventory_transactions
       ORDER BY transaction_date DESC`
    );

    console.log(`/api/inventory-transactions working properly – returned ${result.rowCount} rows`);
    return res.status(200).json(result.rows);
  } catch (err: any) {
    console.error("Error in GET /api/inventory-transactions:", err);
    return res.status(500).json({
      error: "Failed to fetch inventory transactions",
      details: err.message ?? String(err),
    });
  }
});

// GET /api/inventory-transactions/:id → single transaction
router.get("/:id", async (req: Request, res: Response) => {
  console.log("GET /api/inventory-transactions/:id called with id =", req.params.id);

  try {
    const result = await pool.query(
      "SELECT * FROM inventory_transactions WHERE id = $1",
      [req.params.id]
    );

    if (result.rowCount === 0) {
      console.log("/api/inventory-transactions/:id – transaction not found");
      return res.status(404).json({ error: "Inventory transaction not found" });
    }

    console.log("/api/inventory-transactions/:id working properly");
    return res.status(200).json(result.rows[0]);
  } catch (err: any) {
    console.error("Error in GET /api/inventory-transactions/:id:", err);
    return res.status(500).json({
      error: "Failed to fetch inventory transaction",
      details: err.message ?? String(err),
    });
  }
});

export default router;
