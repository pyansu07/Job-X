import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

const startServer = async () => {
  try {
    // --- UPDATE: Drop table if it doesn't have the new column (dev only) ---
    // In a real app, we use migrations. For now, we will just create it correctly.
    await pool.query(`
      CREATE TABLE IF NOT EXISTS jobs (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255),
        company VARCHAR(255),
        location VARCHAR(255),
        salary INTEGER,
        type VARCHAR(50),
        description TEXT,
        recruiter_id INTEGER, -- <--- NEW COLUMN
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ Jobs Table Synced");

    // GET ALL JOBS
    app.get("/jobs", async (req: Request, res: Response) => {
      try {
        const result = await pool.query("SELECT * FROM jobs ORDER BY created_at DESC");
        res.json(result.rows);
      } catch (err) {
        res.status(500).json({ message: "Error fetching jobs" });
      }
    });

    // GET SINGLE JOB
    app.get("/jobs/:id", async (req: Request, res: Response) => {
      try {
        const { id } = req.params;
        const result = await pool.query("SELECT * FROM jobs WHERE id = $1", [id]);
        if (result.rows.length === 0) return res.status(404).json({ message: "Job not found" });
        res.json(result.rows[0]);
      } catch (err) {
        res.status(500).json({ message: "Error fetching job" });
      }
    });

    // POST JOB (Updated to save recruiter_id)
    app.post("/jobs", async (req: Request, res: Response) => {
      try {
        // We expect recruiter_id from the frontend now
        const { title, company, location, salary, type, description, recruiter_id } = req.body;
        
        const result = await pool.query(
          "INSERT INTO jobs (title, company, location, salary, type, description, recruiter_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
          [title, company, location, salary, type, description, recruiter_id || 1] // Default to 1 if missing for testing
        );
        res.json(result.rows[0]);
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error posting job" });
      }
    });

    app.listen(PORT, () => console.log(`🚀 Job Service running on port ${PORT}`));
  } catch (err) {
    console.error("Failed to start Job Service", err);
  }
};

startServer();