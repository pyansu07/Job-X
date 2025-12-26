import { Request, Response } from "express";
import { query } from "../utils/db";

// 1. Get User Profile
export const getProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id; // From Auth Middleware

    const result = await query(
      "SELECT id, name, email, role, bio, skills, resume_link FROM users WHERE id = $1",
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ success: true, user: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// 2. Update Profile (Bio, Skills, Resume Link)
export const updateProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { bio, skills, resumeLink } = req.body; // Expecting simple strings/arrays

    // Update query
    const result = await query(
      `UPDATE users 
       SET bio = COALESCE($1, bio), 
           skills = COALESCE($2, skills), 
           resume_link = COALESCE($3, resume_link) 
       WHERE id = $4 RETURNING id, name, bio, skills, resume_link`,
      [bio, skills, resumeLink, userId]
    );

    res.json({ success: true, message: "Profile Updated", user: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};