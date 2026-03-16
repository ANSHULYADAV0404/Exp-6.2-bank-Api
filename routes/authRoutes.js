import express from "express";
const router = express.Router();

// Controllers import (Dhyan rakhna controllers wali file mein bhi 'export' hona chahiye)
import { register, login, getAccount } from "../controllers/authController.js";
import verifyToken from "../middleware/authMiddleware.js";

// Routes
router.post("/auth/register", register);
router.post("/auth/login", login);
router.get("/account", verifyToken, getAccount);

// Alternative routes (aapke purane code ke hisab se)
router.post("/register", register);
router.post("/login", login);

export default router;