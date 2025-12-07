import { Router, Request, Response } from "express";
import { pool } from "../db";

const router = Router();

// GET /api/inventory → all items
router.get("/", async (req: Request, res: Response) => {
  console.log("GET /api/inventory called");

  try {
    const result = await pool.query(
      `SELECT *
       FROM inventory
       ORDER BY category ASC, item_name ASC`
    );

    console.log(`/api/inventory working properly – returned ${result.rowCount} rows`);
    return res.status(200).json(result.rows);
  } catch (err: any) {
    console.error("Error in GET /api/inventory:", err);
    return res.status(500).json({
      error: "Failed to fetch inventory items",
      details: err.message ?? String(err),
    });
  }
});

// GET /api/inventory/:id → single item
router.get("/:id", async (req: Request, res: Response) => {
  console.log("GET /api/inventory/:id called with id =", req.params.id);

  try {
    const result = await pool.query(
      "SELECT * FROM inventory WHERE id = $1",
      [req.params.id]
    );

    if (result.rowCount === 0) {
      console.log("/api/inventory/:id – item not found");
      return res.status(404).json({ error: "Inventory item not found" });
    }

    console.log("/api/inventory/:id working properly");
    return res.status(200).json(result.rows[0]);
  } catch (err: any) {
    console.error("Error in GET /api/inventory/:id:", err);
    return res.status(500).json({
      error: "Failed to fetch inventory item",
      details: err.message ?? String(err),
    });
  }
});

// POST /api/inventory → create new inventory item
router.post("/", async (req: Request, res: Response) => {
  console.log("POST /api/inventory called with body:", req.body);

  try {
    const {
      hospital_id,   // optional
      item_name,
      category,
      description,
      current_stock,
      min_stock_level,
      max_stock_level,
      unit,
      unit_cost,
      supplier,
      expiry_date,
      batch_number,
      last_restocked_date,
    } = req.body;

    // Validation
    if (!item_name || !category || !unit) {
      return res.status(400).json({
        error: "Missing required fields: item_name, category, unit",
      });
    }

    // If hospital_id missing → get the first hospital automatically
    let finalHospitalId = hospital_id as string | undefined;
    if (!finalHospitalId) {
      const hospRes = await pool.query(
        "SELECT id FROM hospitals ORDER BY created_at ASC LIMIT 1"
      );
      if (!hospRes.rowCount) {
        return res.status(400).json({
          error: "No hospital exists to attach inventory item. Create a hospital first.",
        });
      }
      finalHospitalId = hospRes.rows[0].id;
    }

    const safeCurrent = Number(current_stock) || 0;
    const safeMin = Number(min_stock_level) || 0;
    const safeMax = Number(max_stock_level) || 0;
    const safeUnitCost =
      unit_cost !== undefined && unit_cost !== null
        ? Number(unit_cost)
        : null;

    const insertResult = await pool.query(
      `
      INSERT INTO inventory
        (
          hospital_id,
          item_name,
          category,
          description,
          current_stock,
          min_stock_level,
          max_stock_level,
          unit,
          unit_cost,
          supplier,
          expiry_date,
          batch_number,
          last_restocked_date
        )
      VALUES
        (
          $1, $2, $3, $4,
          $5, $6, $7,
          $8, $9,
          $10, $11, $12,
          $13
        )
      RETURNING *;
      `,
      [
        finalHospitalId,
        item_name,
        category,
        description ?? null,
        safeCurrent,
        safeMin,
        safeMax,
        unit,
        safeUnitCost,
        supplier ?? null,
        expiry_date ?? null,
        batch_number ?? null,
        last_restocked_date ?? null
      ]
    );

    const created = insertResult.rows[0];
    console.log("POST /api/inventory – new item created:", created.id);

    return res.status(201).json(created);
  } catch (err: any) {
    console.error("Error in POST /api/inventory:", err);
    return res.status(500).json({
      error: "Failed to create inventory item",
      details: err.message ?? String(err),
    });
  }
});

export default router;
