import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
  // Use localhost and port 5434 (external docker port)
  connectionString: process.env.DATABASE_URL || "postgresql://user:password@localhost:5434/jobx_db"
});

export const query = (text: string, params?: any[]) => pool.query(text, params);