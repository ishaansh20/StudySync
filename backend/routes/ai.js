import express from "express";
import {
  analyzeWeakness,
  generateStudyPlan,
  generateFlashcards,
  generateMockTest,
} from "../controllers/aiController.js";
import { protect } from "../middlewares/auth.js";
import upload from "../middlewares/upload.js";
import { studyPlanValidation, validate } from "../middlewares/validator.js";

const router = express.Router();

// All routes are protected
router.use(protect);

router.post("/weakness-detector", analyzeWeakness);
router.post("/study-plan", studyPlanValidation, validate, generateStudyPlan);
router.post("/generate-flashcards", upload.single("file"), generateFlashcards);
router.post("/generate-mock-test", generateMockTest);

export default router;
