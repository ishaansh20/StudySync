import express from "express";
import {
  getMockTests,
  createMockTest,
  submitMockTest,
  getMockTestById,
} from "../controllers/mockTestController.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

// All routes are protected
router.use(protect);

router.route("/").get(getMockTests).post(createMockTest);

router.get("/:id", getMockTestById);
router.post("/:id/submit", submitMockTest);

export default router;
