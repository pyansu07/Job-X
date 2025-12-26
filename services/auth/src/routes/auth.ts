import express from "express";
import { register, login } from "../controllers/authController";
import { upload } from "../utils/fileUpload"; // <--- Import Multer

const router = express.Router();

// Add 'upload.single("file")' middleware
// "file" matches the name you used in Frontend: formData.append("file", resume);
router.post("/register", upload.single("file"), register);

router.post("/login", login);

export default router;