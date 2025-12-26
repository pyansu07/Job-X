import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();
// Connects to the 'postgres' service defined in docker-compose
const pool = new Pool({
    connectionString: process.env.DB_URL || "postgresql://user:password@postgres:5432/jobx_db"
});
export const query = (text, params) => pool.query(text, params);
