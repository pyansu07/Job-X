import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/user";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/user", userRoutes);

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`🚀 User Service running on port ${PORT}`));