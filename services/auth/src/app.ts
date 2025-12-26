import express from "express";
import authRoutes from "./routes/auth"; // Ensure this matches your file name (auth.ts)
import cors from "cors";
// import { errorMiddleware } from "./middleware/error."; // Optional: if you created this earlier

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Optional: Global Error Handler (Good for resume)
// app.use(errorMiddleware); 

export default app;