// --- SAFE MODE IMPORTS ---
// We use 'require' here to avoid TypeScript import conflicts
const express = require("express");
const cors = require("cors");

// Standard imports
import dotenv from "dotenv";
import { Pool } from "pg";
import { Kafka } from "kafkajs";
import { Request, Response } from "express"; // Import types only

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3005;

app.use(cors());
app.use(express.json());

// --- Database Connection ---
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

// --- Kafka Producer ---
const kafka = new Kafka({ 
  clientId: "application-service", 
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"] 
});
const producer = kafka.producer();

const startServer = async () => {
  try {
    await producer.connect();
    console.log("✅ Kafka Producer Connected");

    // --- Create Table ---
    await pool.query(`
      CREATE TABLE IF NOT EXISTS applications (
        id SERIAL PRIMARY KEY,
        job_id INTEGER NOT NULL,
        applicant_id INTEGER NOT NULL,
        recruiter_id INTEGER NOT NULL,
        status VARCHAR(50) DEFAULT 'Submitted',
        resume VARCHAR(255) DEFAULT 'link-to-resume',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ Application Table Synced");

    // --- ROUTES ---

    // 1. APPLY FOR A JOB
    // @ts-ignore
    app.post("/applications", async (req: Request, res: Response) => {
      try {
        const { job_id, applicant_id, recruiter_id } = req.body;

        const check = await pool.query(
          "SELECT * FROM applications WHERE job_id = $1 AND applicant_id = $2",
          [job_id, applicant_id]
        );

        if (check.rows.length > 0) {
          return res.status(400).json({ message: "You have already applied to this job." });
        }

        const result = await pool.query(
          "INSERT INTO applications (job_id, applicant_id, recruiter_id) VALUES ($1, $2, $3) RETURNING *",
          [job_id, applicant_id, recruiter_id]
        );
        const application = result.rows[0];

        // Notify Recruiter
        await producer.send({
          topic: "application-received",
          messages: [{ value: JSON.stringify(application) }],
        });

        res.json({ success: true, application });
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error applying for job" });
      }
    });

    // 2. GET APPLICATIONS FOR A JOB
    // @ts-ignore
    app.get("/jobs/:id/applications", async (req: Request, res: Response) => {
      try {
        const { id } = req.params; 
        const result = await pool.query("SELECT * FROM applications WHERE job_id = $1 ORDER BY created_at DESC", [id]);
        res.json(result.rows);
      } catch (err) {
        res.status(500).json({ message: "Error fetching applications" });
      }
    });

    // 3. GET MY APPLICATIONS
    // @ts-ignore
    app.get("/my-applications/:userId", async (req: Request, res: Response) => {
        try {
            const { userId } = req.params;
            const result = await pool.query("SELECT * FROM applications WHERE applicant_id = $1", [userId]);
            res.json(result.rows);
        } catch (err) {
            res.status(500).json({ message: "Error fetching user applications" });
        }
    });

    // 4. UPDATE STATUS
    // @ts-ignore
    app.put("/applications/:id", async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const { status } = req.body; 
            
            const result = await pool.query("UPDATE applications SET status = $1 WHERE id = $2 RETURNING *", [status, id]);
            res.json(result.rows[0]);
        } catch (err) {
            res.status(500).json({ message: "Error updating status" });
        }
    });

    app.listen(PORT, () => console.log(`🚀 Application Service running on port ${PORT}`));

  } catch (err) {
    console.error("Failed to start Application Service", err);
  }
};

startServer();