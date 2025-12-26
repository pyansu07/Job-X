import express from "express";
import { authenticate } from "../middlewares/auth"; // <--- CHANGED THIS
import { getProfile, updateProfile } from "../controllers/user";

const router = express.Router();

// Use 'authenticate' instead of 'isAuth'
router.get("/profile", authenticate, getProfile);
router.put("/profile", authenticate, updateProfile);

export default router;