import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();
const pool = new Pool({
    connectionString: process.env.DATABASE_URL || "postgresql://user:password@postgres:5432/jobx_db"
});
// A helper to make queries look like your old code, but using standard pg
export const query = (text, params) => pool.query(text, params);
