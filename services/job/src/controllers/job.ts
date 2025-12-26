import { Request, Response, NextFunction } from "express";
import { query } from "../utils/db";
import { publishJobPosted } from "../producer";
import { createClient } from "redis";
import { TryCatch } from "../utils/TryCatch";
import ErrorHandler from "../utils/errorHandler";

// Setup Redis Client Locally
const redisClient = createClient({ url: process.env.REDIS_URL || "redis://localhost:6379" });
redisClient.connect().catch(console.error);

// 1. POST JOB (Publisher)
export const createJob = TryCatch(async (req: Request, res: Response, next: NextFunction) => {
  const { title, company, description, location, salary, type } = req.body;
  // User ID from JWT middleware
  const userId = (req as any).user.id; 

  // Insert Job
  const result = await query(
    `INSERT INTO jobs (title, company, description, location, salary, type, recruiter_id) 
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
    [title, company, description, location, salary, type, userId]
  );
  
  const newJob = result.rows[0];

  // A. Trigger Kafka Event (Async)
  await publishJobPosted(newJob);

  // B. Clear Cache
  await redisClient.del("all_jobs");

  res.status(201).json({ success: true, job: newJob });
});

// 2. GET JOBS (Cached)
export const getAllJobs = TryCatch(async (req: Request, res: Response, next: NextFunction) => {
  const cacheKey = "all_jobs";

  // A. Check Redis
  const cachedData = await redisClient.get(cacheKey);
  if (cachedData) {
    return res.json({ success: true, source: "cache", jobs: JSON.parse(cachedData) });
  }

  // B. Check DB
  const result = await query("SELECT * FROM jobs ORDER BY created_at DESC");
  
  // C. Set Redis (TTL 1 hour)
  await redisClient.setEx(cacheKey, 3600, JSON.stringify(result.rows));

  res.json({ success: true, source: "database", jobs: result.rows });
});

// 3. APPLY TO JOB (Simple Link)
export const applyToJob = TryCatch(async (req: Request, res: Response, next: NextFunction) => {
  const { jobId } = req.params;
  const { resumeLink } = req.body;
  const userId = (req as any).user.id;

  if (!resumeLink) throw new ErrorHandler(400, "Resume Link is required");

  await query(
    `INSERT INTO applications (job_id, applicant_id, resume_link) VALUES ($1, $2, $3)`,
    [jobId, userId, resumeLink]
  );

  res.status(201).json({ success: true, message: "Applied successfully" });
});