import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const pool = new Pool({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT) || 5432,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE
});

pool.on("connect", () => {
  console.log(" Connected to PostgreSQL database");
});

//  add type for err
pool.on("error", (err: Error) => {
  console.error(" PostgreSQL connection error:", err.message);
});
