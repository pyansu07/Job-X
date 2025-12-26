"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../middlewares/auth"); // <--- CHANGED THIS
const user_1 = require("../controllers/user");
const router = express_1.default.Router();
// Use 'authenticate' instead of 'isAuth'
router.get("/profile", auth_1.authenticate, user_1.getProfile);
router.put("/profile", auth_1.authenticate, user_1.updateProfile);
exports.default = router;
