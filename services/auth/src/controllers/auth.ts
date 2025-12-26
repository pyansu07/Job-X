import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs"; // Make sure to npm install bcryptjs if you haven't (or use bcrypt)
import jwt from "jsonwebtoken";
import { query } from "../utils/db"; // Our new local DB connection
import ErrorHandler from "../utils/errorHandler";
import { TryCatch } from "../utils/TryCatch";

// 1. REGISTER
export const registerUser = TryCatch(async (req: Request, res: Response, next: NextFunction) => {
  const { name, email, password, role, resumeLink } = req.body;

  if (!name || !email || !password || !role) {
    throw new ErrorHandler(400, "Please fill all details");
  }

  // Check if user exists
  const existingUsers = await query("SELECT id FROM users WHERE email = $1", [email]);
  
  if (existingUsers.rows.length > 0) {
    throw new ErrorHandler(409, "User with this email already exists");
  }

  const hashPassword = await bcrypt.hash(password, 10);

  // Simplified Insert (No Resume, No Profile Pic)
const result = await query(
    `INSERT INTO users (name, email, password, role, resume_link) 
     VALUES ($1, $2, $3, $4, $5) 
     RETURNING id, name, email, role, resume_link, created_at`,
    [name, email, hashPassword, role, resumeLink || null] // Pass null if they didn't provide one
  );
  
  const user = result.rows[0];

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SEC || "secret",
    { expiresIn: "15d" }
  );

  res.status(201).json({
    message: "User Registered Successfully",
    user,
    token,
  });
});

// 2. LOGIN
export const loginUser = TryCatch(async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ErrorHandler(400, "Please fill all details");
  }

  // Simplified Select (No Joins needed for basic auth)
  const result = await query("SELECT * FROM users WHERE email = $1", [email]);

  if (result.rows.length === 0) {
    throw new ErrorHandler(400, "Invalid credentials");
  }

  const user = result.rows[0];

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new ErrorHandler(400, "Invalid credentials");
  }

  // Remove password from response
  delete user.password;

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SEC || "secret",
    { expiresIn: "15d" }
  );

  res.json({
    message: "User Logged In",
    user,
    token,
  });
});