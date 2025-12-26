import app from "./app"; 
import dotenv from "dotenv";
import { query } from "./utils/db"; 

dotenv.config();

const startServer = async () => {
  try {
    // 1. Create Users Table (For fresh installs)
    await query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL CHECK (role IN ('jobseeker', 'recruiter')),
        bio TEXT,
        skills TEXT[],
        resume_link TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 2. FORCE UPDATE SCHEMA (Fixes your "column does not exist" error)
    console.log("🔄 Checking Database Schema...");
    await query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS phone_number VARCHAR(50);`);
    await query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS resume_link TEXT;`);
    await query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS bio TEXT;`);
    console.log("✅ Database Schema Synced");

    const PORT = process.env.PORT || 3001;
    app.listen(PORT, () => console.log(`🚀 Auth Service running on port ${PORT}`));

  } catch (err) {
    console.error("Failed to start Auth Service", err);
  }
};

startServer();