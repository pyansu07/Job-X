import { Request, Response } from "express";
import { query } from "../utils/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req: Request, res: Response): Promise<any> => {
    try {
        // Multer has now populated req.body for us!
        const { name, email, password, role, bio, phoneNumber } = req.body;
        
        // 1. Check if user exists
        const userCheck = await query("SELECT * FROM users WHERE email = $1", [email]);
        if (userCheck.rows.length > 0) {
            return res.status(400).json({ message: "User already exists" });
        }

        // 2. Handle File (Resume)
        // If a file was uploaded, req.file will contain the details
        let resumeLink = null;
        if (req.file) {
            // In a real app, upload this file.path to Cloudinary/S3 and get a URL.
            // For now, we just save the local path.
            resumeLink = req.file.path; 
        }

        // 3. Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 4. Insert into DB
        const newUser = await query(
            `INSERT INTO users (name, email, password, role, bio, skills, resume_link, phone_number) 
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
            [name, email, hashedPassword, role, bio || "", [], resumeLink, phoneNumber]
        );

        // 5. Generate Token
        const token = jwt.sign(
            { id: newUser.rows[0].id, role: newUser.rows[0].role },
            process.env.JWT_SECRET || "supersecret",
            { expiresIn: "1d" }
        );

        res.status(201).json({ 
            message: "User registered successfully", 
            token,
            registeredUser: newUser.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
    
};
// ... (your existing register function is above this) ...

export const login = async (req: Request, res: Response): Promise<any> => {
    try {
        const { email, password } = req.body;

        // 1. Check if user exists
        const result = await query("SELECT * FROM users WHERE email = $1", [email]);
        
        if (result.rows.length === 0) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }

        const user = result.rows[0];

        // 2. Compare Password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }

        // 3. Generate Token
        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET || "supersecret",
            { expiresIn: "1d" }
        );

        res.json({ 
            success: true, 
            token, 
            user: { id: user.id, name: user.name, email: user.email, role: user.role } 
        });

    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
};