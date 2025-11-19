import express from "express";
import {
  getFlashcards,
  createFlashcard,
  updateFlashcard,
  deleteFlashcard,
} from "../controllers/flashcardController.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

// All routes are protected
router.use(protect);

router.route("/").get(getFlashcards).post(createFlashcard);

router.route("/:id").put(updateFlashcard).delete(deleteFlashcard);

export default router;
