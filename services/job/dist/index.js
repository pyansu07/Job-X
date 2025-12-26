import app from "./app.js";
import dotenv from "dotenv";
import { query } from "./utils/db.js";
import { connectKafka } from "./producer.js";
dotenv.config();
const startServer = async () => {
    try {
        await connectKafka();
        // 1. Create Jobs Table (Simplified: No 'companies' table relation)
        await query(`
      CREATE TABLE IF NOT EXISTS jobs (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        company VARCHAR(255) NOT NULL,
        description TEXT,
        location VARCHAR(100),
        salary VARCHAR(50),
        type VARCHAR(50),
        recruiter_id INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
        // 2. Create Applications Table
        await query(`
      CREATE TABLE IF NOT EXISTS applications (
        id SERIAL PRIMARY KEY,
        job_id INTEGER REFERENCES jobs(id),
        applicant_id INTEGER NOT NULL,
        resume_link TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
        const PORT = process.env.PORT || 3002;
        app.listen(PORT, () => console.log(`🚀 Job Service running on port ${PORT}`));
    }
    catch (err) {
        console.error("Failed to start", err);
    }
};
startServer();
