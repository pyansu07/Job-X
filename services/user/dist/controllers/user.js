"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProfile = exports.getProfile = void 0;
const db_1 = require("../utils/db");
// 1. Get User Profile
const getProfile = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.user.id; // From Auth Middleware
        const result = yield (0, db_1.query)("SELECT id, name, email, role, bio, skills, resume_link FROM users WHERE id = $1", [userId]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ success: true, user: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});
exports.getProfile = getProfile;
// 2. Update Profile (Bio, Skills, Resume Link)
const updateProfile = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.user.id;
        const { bio, skills, resumeLink } = req.body; // Expecting simple strings/arrays
        // Update query
        const result = yield (0, db_1.query)(`UPDATE users 
       SET bio = COALESCE($1, bio), 
           skills = COALESCE($2, skills), 
           resume_link = COALESCE($3, resume_link) 
       WHERE id = $4 RETURNING id, name, bio, skills, resume_link`, [bio, skills, resumeLink, userId]);
        res.json({ success: true, message: "Profile Updated", user: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});
exports.updateProfile = updateProfile;
