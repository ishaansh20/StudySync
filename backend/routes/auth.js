import express from "express";
import {
  register,
  login,
  getMe,
  updateProfile,
} from "../controllers/authController.js";
import { protect } from "../middlewares/auth.js";
import {
  registerValidation,
  loginValidation,
  validate,
} from "../middlewares/validator.js";

const router = express.Router();

// Public routes
router.post("/register", registerValidation, validate, register);
router.post("/login", loginValidation, validate, login);

// Private routes
router.get("/me", protect, getMe);
router.put("/profile", protect, updateProfile);

export default router;
