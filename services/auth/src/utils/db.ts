import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://user:password@localhost:5432/jobx_db"
});

export const query = (text: string, params?: any[]) => pool.query(text, params);