import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { query } from "../utils/db"; // Import query, not sql

interface AuthRequest extends Request {
  user?: any;
}

export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || "supersecret");
    
    // Check if user exists in DB
    const result = await query("SELECT * FROM users WHERE id = $1", [decoded.id]);
    
    if (result.rows.length === 0) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid Token" });
  }
};