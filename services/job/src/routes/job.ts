import express from "express";
import { isAuth } from "../middlewares/auth"; // Your existing auth middleware
import { createJob, getAllJobs, applyToJob } from "../controllers/job";

const router = express.Router();

// Public Routes
router.get("/", getAllJobs);

// Protected Routes
router.post("/", isAuth, createJob);
router.post("/:jobId/apply", isAuth, applyToJob);

export default router;