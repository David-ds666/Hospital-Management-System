import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";

const router = express.Router();

/*
----------------------------------
 AUTH ROUTES
----------------------------------
*/

// Register user
// POST /api/auth/register
router.post("/register", registerUser);

// Login user
// POST /api/auth/login
router.post("/login", loginUser);

export default router;