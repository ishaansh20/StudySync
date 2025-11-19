import express from "express";
import {
  getProgress,
  updateProgress,
  getWeeklyStats,
} from "../controllers/progressController.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

// All routes are protected
router.use(protect);

router.route("/").get(getProgress).post(updateProgress);

router.get("/weekly-stats", getWeeklyStats);

export default router;
