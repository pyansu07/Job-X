import app from "./app.js";
import dotenv from "dotenv";
import { query } from "./utils/db.js"; // Use the 'query' function we created earlier
dotenv.config();
async function initDb() {
    try {
        // 1. Create Users Table (Drastically Simplified)
        await query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL DEFAULT 'jobseeker', 
        resume_link VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
        console.log("✅ Auth Database initialized successfully");
    }
    catch (error) {
        console.error("❌ Error initializing database:", error);
        process.exit(1);
    }
}
// Start Server
const PORT = process.env.PORT || 3001;
initDb().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Auth Service running on http://localhost:${PORT}`);
    });
});
